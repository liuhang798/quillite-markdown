import test from 'node:test';
import assert from 'node:assert/strict';
import {liveHits,resolveHit} from '../src/library-hit.js';
import {readingTrail} from '../src/reading-memory.js';
import {annotationKey,captureAnchor,decodeAnnotations} from '../src/reading-anchors.js';
import {migrateReadingNotes,markdownNotes} from '../src/reading-notes.js';
import {workflowText} from '../src/locales/workflow.js';

test('resolve the same source text again after line insertions, duplicates and case changes',()=>{
  const raw='😀\r\nfoo ID\r\nbar id id';
  const hits=liveHits(raw,'id');
  assert.deepEqual(hits.map(h=>[h.line,h.columnIndex]),[[2,0],[3,0],[3,1]]);
  assert.equal(raw.slice(hits[2].index,hits[2].index+hits[2].length),'id');
  assert.equal(resolveHit(liveHits('extra id\n'+raw,'id'),hits[0],0).line,3);
  assert.equal(resolveHit(liveHits('other id\nid','id'),hits[0],0),null);
  assert.equal(liveHits('A+?\n'.repeat(500),'a+?').length,101);
  assert.equal(liveHits('A+?\n'.repeat(500),'a+?',2).length,2);
});

test('the trail records explicit visits, does not lose cancelled stops and discards forward after branching',async()=>{
  const trail=readingTrail((a,b)=>a===b,()=>{});
  const point=(path,scrollTop)=>({path,scrollTop,revision:'r1'});
  const a=point('a',13), b=point('b',30), c=point('b',103);
  trail.visit(a);trail.visit(b);
  const log=[];
  const move=(back,p,result=true)=>trail.go(back,p,async t=>{log.push(t);return result;});
  await move(true,c,false);await move(true,c);await move(true,b);await move(false,a);await move(false,b);
  assert.deepEqual(log,[b,b,a,b,c]);
  await move(true,c);
  trail.visit(b);
  await move(false,b);
  assert.equal(log.length,6);
  trail.rename('b','renamed');
  await move(true,c);
  assert.equal(log.at(-1).path,'renamed');
});

test('only a verified rename moves private notes and never overwrites a destination',()=>{
  const item={...captureAnchor([{tag:'P',text:'private'}],0,0,'private','r1'),id:'1',color:'yellow',note:'mine'};
  const raw=JSON.stringify([item]);
  const source=annotationKey('a.md',false),target=annotationKey('b.md',false);
  const data=new Map([[source,raw]]);
  const store={getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v),removeItem:k=>data.delete(k)};
  const request={path:'a.md',revision:'r1'},receipt={replacedPath:'a.md',path:'b.md',revision:'r1'};
  for(const mismatch of [{replacedPath:''},{revision:'r2'}]){
    migrateReadingNotes(request,{...receipt,...mismatch},false,store);
    assert.equal(store.getItem(target),null);
  }
  data.set(target,'[]');
  assert.throws(()=>migrateReadingNotes(request,receipt,false,store));
  assert.equal(data.get(source),raw);
  data.delete(target);
  migrateReadingNotes(request,receipt,false,store);
  assert.equal(data.has(source),false);
  assert.deepEqual(decodeAnnotations(data.get(target)),[item]);
  assert.throws(()=>decodeAnnotations(JSON.stringify([{...item,note:'a'.repeat(2001)}])));
  assert.doesNotMatch(markdownNotes('file.md',[{item,group:0,title:'title'}],k=>k),/r1|reading-marks/);
});
test('all workflow labels cover eleven languages with matching interpolation tokens',()=>{
  const tokens=s=>s.match(/\{\w+\}/g)?.sort()||[];
  for(const [key,langs] of Object.entries(workflowText)){
    assert.equal(Object.keys(langs).length,11);
    for(const value of Object.values(langs)){
      assert.ok(value?.trim(),key);
      assert.deepEqual(tokens(value),tokens(langs.en),key);
    }
  }
});
