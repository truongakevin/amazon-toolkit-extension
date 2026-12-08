const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const source = fs.readFileSync(require('node:path').join(__dirname, '../content.js'), 'utf8');
function section(start, end) { return source.slice(source.indexOf(start), source.indexOf(end, source.indexOf(start))); }
const context = vm.createContext({
  Date: class extends Date { constructor(...args) { super(...(args.length ? args : [2026, 9, 26, 12])); } },
});
vm.runInContext(
  section('  const MONTHS', '  let settings') +
  section('  function startOfLocalDay', '  function parseInputDate') +
  section('  function inferYear', '  function getCandidateDeliveryTexts') +
  section('  function getSearchResultCards', '  function hasActiveFilter'), context);
for (const [label, month, day] of [
  ['FREE delivery Nov 1 - 4 for Prime members', 10, 4],
  ['FREE delivery Nov 1 – 4', 10, 4],
  ['FREE delivery Nov 1 to 4', 10, 4],
  ['FREE delivery Oct 31 - Nov 2 for Prime members', 10, 2],
  ['FREE delivery Fri, Oct 30', 9, 30],
  ['FREE delivery Today 8 PM - 11 PM', 9, 26],
  ['FREE delivery Tomorrow, Oct 27', 9, 27],
]) {
  const result = context.parseDeliveryWindow(label);
  assert.equal(result.end.getMonth(), month, label);
  assert.equal(result.end.getDate(), day, label);
}
assert.equal(context.parseDeliveryWindow('No estimate'), null);
// Same product in a sponsored card, organic card and carousel must all be
// filtered. A card matched by two selectors must only be counted once.
const card = asin => ({ getAttribute: name => name === 'data-asin' ? asin : null });
const sponsored = card('B0BS4DRBHM'), organic = card('B0BS4DRBHM');
const carousel = card('B0BS4DRBHM'), other = card('OTHER');
context.document = { querySelectorAll: selector => selector === 'primary'
  ? [sponsored, organic, other] : [sponsored, organic, carousel, other, card('')] };
context.SEARCH_RESULT_SELECTOR = 'primary';
context.SEARCH_RESULT_FALLBACK_SELECTOR = 'fallback';
const result = context.getSearchResultCards();
assert.equal(result.length, 4);
for (const c of [sponsored, organic, carousel, other]) assert.ok(result.includes(c));
console.log('Passed: 8 delivery parsing cases and duplicate/carousel card coverage.');
