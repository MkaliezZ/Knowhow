'use strict';

// NODE_PATH=/path/to/node_modules node tests/check_r833_english.cjs
const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const {join} = require('node:path');
const {JSDOM} = require('jsdom');

const root = join(__dirname, '..');
const read = path => readFileSync(join(root, path), 'utf8');
const {window} = new JSDOM('<!doctype html><html lang="zh"><body></body></html>', {
  runScripts: 'outside-only'
});
const {document} = window;
const labs = new Map();
window.studyLabs = {
  register(names, factory) {
    assert.equal(typeof factory, 'function');
    for (const name of names) {
      assert(!labs.has(name), 'Duplicate English activity on ' + name);
      labs.set(name, factory);
    }
  }
};
window.eval(read('ui/english-labs.js'));

const titles = new Set();
for (const file of ['concepts', 'practice/concept-supplement', 'practice/grade-concepts']) {
  const {cards} = JSON.parse(read('content/' + file + '.json'));
  cards.filter(c => c.subject === '英语').forEach(c => titles.add(c.title));
}
for (const card of JSON.parse(read('content/standards/r833-english.json'))) {
  if (card.rule) titles.add(card.title);
}
function mount(title) {
  assert(titles.has(title), 'No matching card for ' + title);
  const factory = labs.get('英语/' + title);
  assert(factory, 'Missing English activity on ' + title);
  const box = factory();
  document.body.replaceChildren(box);
  assert(box.matches('section.lab-widget'));
  assert(box.querySelector('h3').textContent.trim());
  assert(box.querySelector('p').textContent.trim());
  assert(box.querySelector('output[aria-live="polite"]').textContent.trim());
  for (const element of box.querySelectorAll('button')) assert.equal(element.type, 'button');
  return box;
}

let paths = 0;
const sequence = '间接疑问和宾语从句';
{
  const box = mount(sequence);
  const output = box.querySelector('output');
  const sentence = box.querySelector('p[lang="en"]');
  const buttons = new Map([...box.querySelectorAll('button')].map(el => [el.textContent, el]));
  const parts = ['where', 'the key', 'is'];
  const undo = buttons.get('退一步');
  const reset = buttons.get('重排');
  assert(undo.disabled && reset.disabled);
  for (const first of parts) {
    for (const second of parts.filter(p => p !== first)) {
      const third = parts.find(p => p !== first && p !== second);
      const order = [first, second, third];
      for (const part of order) {
        buttons.get(part).click();
        assert(buttons.get(part).disabled);
      }
      assert.equal(sentence.textContent, 'Do you know ' + order.join(' ') + '?');
      const correct = first === 'where' && second === 'the key';
      assert.equal(output.textContent.startsWith('答对了'), correct, sentence.textContent);
      if (!correct) assert.match(output.textContent, /where|主语/);
      undo.click();
      assert(!buttons.get(third).disabled);
      assert(buttons.get(first).disabled && buttons.get(second).disabled);
      reset.click();
      assert(undo.disabled && reset.disabled);
      assert(parts.every(part => !buttons.get(part).disabled));
      assert(sentence.textContent.includes('___'));
      paths++;
    }
  }
}

const scenarios = new Map([
  ['按时间线索选择动词形式', ['paints', 'is painting', 'painted', 'will paint']],
  ['人称代词的格', ['he', 'him', 'his', 'his']],
  ['所属关系', ['he', 'him', 'his', 'his']],
  ['比较级和最高级', ['longer', 'shorter', 'the longest', 'the shortest']],
  ['被动语态', ['is checked', 'is being checked', 'was checked', 'will be checked']],
  ['现在进行时的被动语态', ['is checked', 'is being checked', 'was checked', 'will be checked']],
  ['元音字母和元音组合', ['moon', 'book', 'book', 'moon']]
]);
assert.equal(labs.size, scenarios.size + 1);
assert.equal(new Set(labs.values()).size, 6);
function choose(select, index) {
  select.selectedIndex = index;
  select.dispatchEvent(new window.Event('change', {bubbles: true}));
}

for (const [title, keys] of scenarios) {
  const box = mount(title);
  const [scene, answer] = box.querySelectorAll('label select');
  const output = box.querySelector('output');
  const sentence = box.querySelector('p[lang="en"]');
  assert.equal(scene.options.length, keys.length);
  assert.equal(answer.selectedIndex, 0);
  assert.equal(sentence.textContent.includes('___'), true);
  const forms = new Set();
  for (let i = 0; i < keys.length; i++) {
    choose(scene, i);
    const model = sentence.textContent;
    forms.add(model);
    let correct = 0;
    for (let j = 1; j < answer.options.length; j++) {
      choose(answer, j);
      const word = answer.options[j].textContent;
      assert.equal(sentence.textContent, model.replace('___', word));
      const accepted = output.textContent.startsWith('答对了');
      assert.equal(accepted, word === keys[i], title + ' / ' + sentence.textContent);
      if (accepted) correct++;
      else assert.match(output.textContent, /^再试一次。.+/);
      paths++;
    }
    assert.equal(correct, 1);
    box.querySelector('button').click();
    assert.equal(answer.selectedIndex, 0);
    assert.equal(scene.selectedIndex, i);
    assert.equal(sentence.textContent, model);
    assert.equal(document.activeElement, answer);
  }
  assert.equal(forms.size, keys.length);
  // Keeping the same answer when the context changes must trigger fresh feedback.
  choose(scene, 0);
  choose(answer, [...answer.options].findIndex(o => o.textContent === keys[0]));
  assert.match(output.textContent, /^答对了/);
  choose(scene, 1);
  assert.match(output.textContent, /^再试一次/);
  assert.equal(answer.selectedOptions[0].textContent, keys[0]);
  const reopened = mount(title);
  assert.equal(reopened.querySelectorAll('select')[1].selectedIndex, 0);
}
console.log('English activities passed on ' + labs.size + ' cards across ' + paths + ' answer paths.');
window.close();
