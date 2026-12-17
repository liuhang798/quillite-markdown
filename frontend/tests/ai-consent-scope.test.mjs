import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';

// Exercise the actual handlers with no native bridge. If either tries to send
// before consent (or read the full document in review), the test must fail.
const renderer = readFileSync(new URL('../src/renderer.js', import.meta.url), 'utf8');
for (const [handler,scope] of [['runAIDocumentReview','full'],['generateAIRewrite','input']]) {
  test('unchecked ' + handler + ' explains its own sending scope without starting a request', async () => {
    const start = renderer.indexOf('async function ' + handler + '()');
    assert.notEqual(start,-1);
    const end = renderer.indexOf('\n}',start) + 2;
    let focused = false;
    const consent = {checked:false, focus(){focused=true;}};
    const status = {};
    const els = {
      aiReviewConsent:consent, aiCloudConsent:consent, aiReviewStatus:status, aiRewriteStatus:status,
      aiReviewInstruction:{value:'Check'}, aiInstruction:{value:'Draft'}, aiRewriteAction:{value:'generate'},
      aiLengthField:{classList:{contains:()=>true}},
    };
    await vm.runInNewContext(renderer.slice(start,end) + '\n' + handler + '()', {
      codeEditor:{}, aiRewriteSelection:{}, aiRewriteRequestText:()=>'', exceedsAIInputLimit:()=>false, els, t:key=>key,
    });
    assert.equal(status.textContent,scope === 'full' ? 'aiReviewConsent' : 'aiNeedCloudConsent');
    assert.equal(focused,true);
  });
}
