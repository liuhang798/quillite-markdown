import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import test from 'node:test';
import {mergeFeedbackImages, feedbackErrorLabel} from '../src/feedback-images.js';

const mib=1024*1024, file=(path,size)=>({path,name:path.split('/').at(-1),size});
test('feedback merges by path without mutating the previous selection and enforces inclusive file/count/total limits',()=>{
  const a=file('a/pic.jpg',1),b=file('b/pic.jpg',2),refreshed={...a,size:3},previous=[a,b];
  assert.deepEqual(mergeFeedbackImages(previous,[refreshed]),[refreshed,b]);
  for(const size of [0,-1,NaN,'1',5*mib+1]) assert.throws(()=>mergeFeedbackImages(previous,[{...a,size}]),/FEEDBACK_IMAGE_LIMITS/);
  assert.throws(()=>mergeFeedbackImages(previous,Array.from({length:4},(_,i)=>file(String(i),1))),/FEEDBACK_IMAGE_LIMITS/);
  assert.deepEqual(previous,[a,b]);
  assert.equal(mergeFeedbackImages([],Array.from({length:5},(_,i)=>file(String(i),3*mib))).length,5);
  const full=[0,1,2].map(i=>file(String(i),5*mib));
  assert.equal(mergeFeedbackImages(full,[full[1]]).length,3);
  assert.throws(()=>mergeFeedbackImages(full,[file('over',1)]),/FEEDBACK_IMAGE_LIMITS/);
  for(const err of ['FEEDBACK_IMAGE_LIMITS',Error('FEEDBACK_IMAGE_LIMITS')]) assert.equal(feedbackErrorLabel(err,'feedbackSubmitFailed'),'feedbackImagesHint');
});

const renderer=readFileSync(new URL('../src/renderer.js',import.meta.url),'utf8');
const block=renderer.slice(renderer.indexOf('let feedbackGeneration ='),renderer.indexOf('function renderUpdateBanner()'));
function fixture() {
  const elements=new Map(), visible=new Set(['hidden']);
  const el=key=>{if(!elements.has(key))elements.set(key,{value:'',textContent:'',focus(){},append(){},replaceChildren(){},setAttribute(){},dataset:{}});return elements.get(key);};
  const calls=[], notices=[], api={getFeedbackSystemInfo:async()=>({}),selectFeedbackImages:async()=>[],submitFeedback:async input=>calls.push(input)};
  const state={feedbackImages:[]};
  const global={window:{quilliteMarkdown:api},state,els:{feedbackForm:{reset(){},elements:{feedbackCategory:{}}},feedbackImageList:el('list'),feedbackDialog:{classList:{add:k=>visible.add(k),remove:k=>visible.delete(k),contains:k=>visible.has(k)}}},$:el,
    document:{createElement:()=>({...el('base')}),body:{classList:{add(){},remove(){}}}},requestAnimationFrame:fn=>fn(),
    t:k=>'local:'+k,showToast:msg=>notices.push(msg),mergeFeedbackImages,feedbackErrorLabel};
  vm.runInNewContext(block,global);return {...global,api,calls,notices,el,visible};
}
const wait=()=>{let finish;const promise=new Promise(resolve=>{finish=resolve;});return {promise,finish};};
test('invalid selection or submission retains attachments and shows the translated reason',async()=>{
  const f=fixture();await f.openFeedback();
  const old=[file('a',5*mib),file('b',5*mib),file('c',5*mib)];f.state.feedbackImages=old;
  f.api.selectFeedbackImages=async()=>[file('d',1)];await f.chooseFeedbackImages();
  assert.strictEqual(f.state.feedbackImages,old);assert.deepEqual(f.notices,['local:feedbackImagesHint']);
  f.el('#feedbackMessage').value='enough characters';
  f.api.submitFeedback=async()=>{throw 'FEEDBACK_IMAGE_LIMITS';};
  await f.submitFeedbackForm({preventDefault(){}});
  assert.equal(f.el('#feedbackMessageStatus').textContent,'local:feedbackImagesHint');
  assert.strictEqual(f.state.feedbackImages,old);assert(!f.visible.has('hidden'));
});
test('closing and reopening cannot reuse an earlier picker result',async()=>{
  const f=fixture(),late=wait();await f.openFeedback();
  f.api.selectFeedbackImages=()=>late.promise;
  const old=f.chooseFeedbackImages();f.closeFeedback();await f.openFeedback();
  late.finish([file('old-private-path',1)]);await old;
  assert.equal(f.state.feedbackImages.length,0);assert.deepEqual(f.notices,[]);
  f.el('#feedbackMessage').value='enough characters';await f.submitFeedbackForm({preventDefault(){}});
  assert.equal(f.calls.length,1);assert.deepEqual(f.calls[0].imagePaths,[]);
});
test('late success or failure does not close or modify a new draft',async()=>{
  for(const fail of [true,false]){
    const f=fixture(),late=wait();await f.openFeedback();f.el('#feedbackMessage').value='first draft';
    f.api.submitFeedback=async()=>{await late.promise;if(fail)throw Error('previous form');};
    const request=f.submitFeedbackForm({preventDefault(){}});f.closeFeedback();await f.openFeedback();f.el('#feedbackMessage').value='new draft';
    late.finish();await request;assert(!f.visible.has('hidden'));assert.equal(f.el('#feedbackMessage').value,'new draft');
    assert.equal(f.el('#feedbackMessageStatus').textContent,'');assert.deepEqual(f.notices,[]);
  }
});
