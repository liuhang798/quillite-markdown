import test from 'node:test';
import assert from 'node:assert/strict';
import {isParserStackLimit, imageRejectionHint} from '../src/render-recovery.js';

test('only native parser recursion failures select the source fallback', () => {
  assert.equal(isParserStackLimit(new RangeError('Maximum call stack size exceeded')), true);
  assert.equal(isParserStackLimit({name: 'InternalError', message: 'too much recursion'}), true);
  assert.equal(isParserStackLimit(new RangeError('Selection points outside of document')), false);
  assert.equal(isParserStackLimit(new Error('Maximum call stack size exceeded')), false);
});

test('expected image format rejections are distinct from genuine storage failures', () => {
  assert.equal(imageRejectionHint('unsupported clipboard image type: image/svg+xml'), 'clipboardSvgHint');
  assert.equal(imageRejectionHint(new Error('IMAGE_EMBED_TYPE: only raster images can be embedded')), 'embeddedRasterHint');
  assert.equal(imageRejectionHint('IMAGE_EMBED_TYPE: image contents do not match its type'), 'imageEmbedType');
  assert.equal(imageRejectionHint('permission denied'), '');
  assert.equal(imageRejectionHint('IMAGE_EMBED_TYPE: image exceeds 25 MiB'), '');
});
