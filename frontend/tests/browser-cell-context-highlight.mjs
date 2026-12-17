import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {createServer} from 'vite';
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_MODULE||'playwright');
const server=await createServer({root:fileURLToPath(new URL('..',import.meta.url)),server:{host:'127.0.0.1',port:0,watch:null,hmr:false},logLevel:'error'});
let browser;
try{
  await server.listen();browser=await chromium.launch({executablePath:process.env.BROWSER_EXECUTABLE||undefined});
  const page=await browser.newPage({viewport:{width:1400,height:900}});page.setDefaultTimeout(7000);
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.route('**/*',r=>new URL(r.request().url()).hostname==='127.0.0.1'?r.continue():r.abort());
  await page.goto(server.resolvedUrls.local[0]+'tests/fixtures/app-drag-audit.html');
  const app=page.frameLocator('iframe');await app.locator('body').evaluate(()=>import('/src/main.js'));await app.locator('#newFileButton').click();
  const editor=app.locator('#markdownEditor > .cm-editor');
  const root=(task,arg)=>editor.evaluate(async(el,[task,arg])=>{
    const {EditorView}=await import('/node_modules/@codemirror/view/dist/index.js'), v=EditorView.findFromDOM(el);
    if(task==='set')v.dispatch({changes:{from:0,to:v.state.doc.length,insert:arg},selection:{anchor:0}});
    if(task==='all'){v.focus();v.dispatch({selection:{anchor:v.state.doc.length,head:0}});}
    if(task==='select'){v.focus();v.dispatch({selection:{anchor:arg[0],head:arg[1]}});}
    return v.state.doc.toString();
  },[task,arg]);
  await app.getByRole('button',{name:'即时渲染',exact:true}).click();
  const text=['第一行','第二行','第三行','第四行'];
  const sample='<mark>'+text.join('\n')+'</mark>\n\n| A | B |\n| --- | --- |\n| x | y |';
  await root('set',sample);
  const painted=editor.locator('> .cm-scroller > .cm-content .cm-live-mark');
  for(const value of text)await painted.filter({hasText:value}).first().waitFor({state:'visible'});
  const line=editor.locator('> .cm-scroller > .cm-content > .cm-line');
  assert.deepEqual(await line.evaluateAll(lines=>lines.slice(0,4).map(el=>el.innerText)),text);
  assert.equal(await editor.locator('.cm-live-table .cm-live-mark').count(),0);
  await painted.filter({hasText:'第二行'}).first().click();await page.keyboard.press('End');
  await page.keyboard.insertText('补');
  assert.equal(await root('read'),sample.replace('第二行','第二行补'));
  await painted.filter({hasText:'第二行补'}).waitFor({state:'visible'});
  await page.keyboard.press('Control+z');assert.equal(await root('read'),sample);
  await app.getByRole('button',{name:'源码',exact:true}).click();
  assert.equal(await painted.count(),0);assert.equal(await root('read'),sample);
  await app.getByRole('button',{name:'即时渲染',exact:true}).click();
  await painted.filter({hasText:'第四行'}).waitFor({state:'visible'});
  const old='==旧标记==\n\n- 第一项\n- 第二项';
  await root('set',old);await root('all');
  await app.locator('[data-format="highlight"]:visible').click();
  assert.equal(await root('read'),'==旧标记==\n\n- <mark>第一项</mark>\n- <mark>第二项</mark>');
  await page.keyboard.press('Control+z');assert.equal(await root('read'),old);
  const rich='公式 $a==b==c$ 和 ==**重要** 说明==';
  await root('set',rich);
  const pos=rich.indexOf('b==');await root('select',[pos,pos]);
  await app.locator('[data-format="highlight"]:visible').click();assert.equal(await root('read'),rich);
  const word=rich.indexOf('重要');await root('select',[word,word+2]);
  await page.keyboard.press('Control+Shift+h');
  assert.equal(await root('read'),'公式 $a==b==c$ 和 **重要**<mark> 说明</mark>');
  await page.keyboard.press('Control+z');assert.equal(await root('read'),rich);
  const pathTable='<!-- quillite-table-widths: 180 -->\nA | B\n--- | ---\nrow | C:\\';
  await root('set',pathTable);
  const pathRow=editor.locator('.cm-live-table table tbody tr').first();
  const rows=pathTable+'\nfoo | bar';
  await root('set',rows);
  for(const [name,expected] of [['复制当前行',pathTable+'\nrow | C:\\\nfoo | bar'],['下移一行',rows.replace('row | C:\\\nfoo | bar','foo | bar\nrow | C:\\')]]){
    await pathRow.locator('td').first().click({button:'right'});
    assert.ok(await app.getByRole('menuitem',{name:'上移一行'}).isDisabled());
    await app.getByRole('menuitem',{name}).click();
    assert.equal(await root('read'),expected);
    await page.keyboard.press('Control+z');
    assert.equal(await root('read'),rows);
  }
  await root('set',pathTable);
  await pathRow.locator('td').first().click({button:'right'});
  await app.getByRole('menuitem',{name:'删除当前行'}).click();
  assert.equal(await root('read'),pathTable.slice(0,pathTable.lastIndexOf('\n')));
  await editor.locator('.cm-live-table table th').first().waitFor();
  await page.keyboard.press('Control+z');
  assert.equal(await root('read'),pathTable);
  await pathRow.locator('td').first().click({button:'right'});
  await app.getByRole('menuitem',{name:'删除当前列'}).click();
  assert.equal(await root('read'),'<!-- quillite-table-widths: 220 -->\n| B|\n| ---|\n| C:\\ |');
  await page.keyboard.press('Control+z');
  assert.equal(await root('read'),pathTable);
  await pathRow.locator('td').last().click({button:'right'});
  await app.getByRole('menuitem',{name:'在右侧插入列'}).click();
  assert.equal(await pathRow.locator('td').count(),3);
  assert.ok((await root('read')).includes('180, 220, 220'));
  await page.keyboard.insertText('NEW');
  assert.match(await root('read'),/C:\\ \|\s*NEW\s*\|/);
  await page.keyboard.press('Control+z');await page.keyboard.press('Control+z');
  assert.equal(await root('read'),pathTable);
  await root('set',old);
  await root('all');await page.keyboard.press('Control+Shift+h');
  assert.ok((await root('read')).includes('- <mark>第二项</mark>'));
  await page.keyboard.press('Control+z');assert.equal(await root('read'),old);
  for(const n of [3,80]){
    const original='| A | B |\n| :--- | ---: |\n'+Array.from({length:n},(_,i)=>`| x${i} | y${i} |`).join('\n');
    await root('set',original);
    const table=editor.locator('.cm-live-table table').first();
    await table.locator('th').first().click({button:'right'});
    await app.getByRole('menuitem',{name:'在上方插入行'}).waitFor();
    assert.ok(await app.getByRole('menuitem',{name:'在上方插入行'}).isDisabled());
    assert.ok(await app.getByRole('menuitem',{name:'删除当前行'}).isDisabled());
    await page.keyboard.press('Escape');
    const row=Math.floor(n/2);
    for(const command of ['删除当前行','删除当前列']){
      await table.locator('tbody tr').nth(row).locator('td').last().click({button:'right'});
      await app.getByRole('menuitem',{name:command}).click();
      const expected=command==='删除当前行'
        ? original.split('\n').filter((_,i)=>i!==row+2).join('\n')
        : original.split('\n').map(s=>s.slice(0,s.indexOf('|',1)+1)).join('\n');
      assert.equal(await root('read'),expected);
      if(command==='删除当前列'){
        await table.locator('tbody tr').nth(row).locator('td').first().click({button:'right'});
        assert.ok(await app.getByRole('menuitem',{name:'删除当前列'}).isDisabled());
        await page.keyboard.press('Escape');
      }
      await page.keyboard.press('Control+z');
      assert.equal(await root('read'),original);
    }
    for(const [command,expected] of [['在下方插入行',`| x${row} | y${row} |\n|  |  |`],['在左侧插入列',`| x${row} |  | y${row} |`]]){
      await table.locator('tbody tr').nth(row).locator('td').nth(1).click({button:'right'});
      await app.getByRole('menuitem',{name:command}).click();
      assert.ok((await root('read')).includes(expected),command);
      await page.keyboard.insertText('NEW');
      const target=command.includes('行')?`| x${row} | y${row} |\n| |NEW|`:`|x${row}|NEW|y${row}|`;
      const compact=s=>s.replaceAll(' ','');
      assert.ok(compact(await root('read')).includes(compact(target)),command+' focus: '+(await root('read')).split('\n').filter(l=>l.includes('NEW')));
      await page.keyboard.press('Control+z');await page.keyboard.press('Control+z');
      assert.equal(await root('read'),original);
    }
  }
  const highlight=app.locator('[data-format="highlight"]:visible');
  async function selectText(doc,word,caret=false){
    await root('set',doc);const at=doc.indexOf(word);
    await root('select',caret?[at+1,at+1]:[at,at+word.length]);
  }
  for(const code of ['例：<code title="a > b">==keep==</code>', '<code>\n\n==keep==\n\n</code>']){
    await selectText(code,'keep',true);await highlight.click();assert.equal(await root('read'),code);
  }
  await root('set','<code>\n\n==keep==\n\n</code>\n\n外部 ==照常高亮==');
  await app.locator('#editButton').click();
  await app.locator('#markdownContent code').filter({hasText:'==keep=='}).waitFor({state:'visible'});
  await app.locator('#markdownContent mark').filter({hasText:'照常高亮'}).waitFor({state:'visible'});
  await app.locator('#editButton').click();
  const emphasis='这份**合同**有效';
  await selectText(emphasis,'合同');await highlight.click();
  assert.equal(await root('read'),'这份<mark>**合同**</mark>有效');
  await app.locator('#editButton').click();
  await app.locator('#documentView p mark strong').filter({hasText:'合同'}).waitFor({state:'visible'});
  await app.locator('#editButton').click();
  const link='参见[指南][]。\n\n[指南]: /guide';
  await selectText(link,'指南');await highlight.click();await highlight.click();assert.equal(await root('read'),link);
  await page.keyboard.press('Control+z');assert.ok((await root('read')).includes('<mark>[指南][]</mark>'));
  await page.keyboard.press('Control+z');assert.equal(await root('read'),link);
  const legacy='==旧第一行\n旧第二行==';
  await selectText(legacy,'旧第二行');
  await editor.locator('.cm-live-highlight').filter({hasText:'旧第一行'}).first().waitFor();
  await highlight.click();assert.equal(await root('read'),'<mark>旧第一行\n</mark>旧第二行');
  await page.keyboard.press('Control+z');assert.equal(await root('read'),legacy);
  assert.deepEqual(errors,[]);console.log('PASS rich highlight, reading preview, protected code, references, multiline legacy, table focus and undo');
}finally{await browser?.close();await server.close();}
