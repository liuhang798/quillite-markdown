import test from 'node:test';
import assert from 'node:assert/strict';
import { offlinePicturePlan, singlePictureEdits } from '../src/offline-pictures.js';
import { remembersPictures, setPicturePermission } from '../src/package-pictures.js';

test('remembered image permission is scoped, revocable and fails closed', () => {
  let raw='not JSON';
  const storage={getItem:()=>raw,setItem:(_,value)=>{raw=value;}};
  const a={path:'/a/p.textpack',bundleKind:'textpack',bundleSessionId:'session'};
  const b={...a,path:'/b/p.textpack'};
  assert.equal(remembersPictures(storage,a),false);
  setPicturePermission(storage,'document',a);
  assert.equal(remembersPictures(storage,{...a}),true);
  assert.equal(remembersPictures(storage,b),false);
  setPicturePermission(storage,'all');assert.equal(remembersPictures(storage,b),true);
  setPicturePermission(storage,'ask');assert.equal(remembersPictures(storage,b),false);
  assert.equal(remembersPictures(storage,a),true);
  setPicturePermission(storage,'clear');assert.equal(remembersPictures(storage,a),false);
});

test('package conversion plans use UTF-8 positions; failed links, literal examples and shared definitions survive', () => {
  const a='https://cdn.example/a.png', b='https://cdn.example/b.png';
  const md='图🙂 ![inline]('+a+')\n\n![ref][photo] and [ordinary][photo]\n\n[photo]: '+a+' "title"\n\n<img src="'+b+'">\n\n`![]('+a+')`\n\n![local](assets/p.png)';
  const plan=offlinePicturePlan(md,true,'id');
  assert.deepEqual(plan.links,[a,b]);assert.deepEqual(plan.required,['assets/p.png']);
  assert.equal(plan.content,md);assert.deepEqual(plan.local,[]);
  let bytes=Buffer.from(md);
  for(const e of plan.edits.toReversed()) if(e.index===0) {
    bytes=Buffer.concat([bytes.subarray(0,e.start),Buffer.from(e.before+'assets/new.png'+e.after),bytes.subarray(e.end)]);
  }
  let single=md;
  for(const e of singlePictureEdits(md,a,'assets/new.png').toReversed()) single=single.slice(0,e.from)+e.insert+single.slice(e.to);
  assert.equal(bytes.toString(),single);assert.equal(single.split('assets/new.png').length-1,2);
  for(const part of ['[ordinary][photo]','[photo]: '+a,'`![]('+a+')`','<img src="'+b+'">',' "title"'])assert.ok(single.includes(part),part);
  const plain=offlinePicturePlan(md,false,'id');assert.equal(plain.local.length,1);
  assert.deepEqual(plain.links,[a,b]);
});

test('complex responsive sources stay intact and do not prevent saving unrelated images', () => {
  const complex='<img srcset="local.png 2x, https://example.org/retina.png 3x">';
  const ref='https://example.org/simple.png',md=complex+'\n\n![ok]('+ref+')';
  for(const packaged of [true,false]){
    const p=offlinePicturePlan(md,packaged,'id');
    assert.deepEqual(p.links,[ref]);assert.ok(p.content.includes(complex));
    assert.ok(p.warnings.some(w=>w.code==='UNSUPPORTED_IMAGE'));
  }
  assert.equal(singlePictureEdits(md,ref,'assets/ok.png').length,1);
});
