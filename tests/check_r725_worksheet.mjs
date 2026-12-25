// Exercise the scripts embedded in the shipped ZIPs, with a small DOM substitute.
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import vm from 'node:vm';

function element(tag, id = '') {
  return {
    tag, id, value: '', options: [], children: [], events: {}, textContent: '',
    classList: { toggle() {} },
    appendChild(child) { this.children.push(child); },
    addEventListener(type, handler) { this.events[type] = handler; },
    replaceChildren() { this.children = []; },
    querySelectorAll() { return []; },
    querySelector() { return {value: this.children[0].id}; },
    setAttribute() {},
    scrollIntoView() {},
  };
}

function check(name, count) {
  const path = fileURLToPath(new URL('../handoff/R725/Knowhow-R725-' + name + '.zip', import.meta.url));
  const html = execFileSync(process.argv[2] || 'python3', [
    '-c', 'import sys,zipfile; sys.stdout.buffer.write(zipfile.ZipFile(sys.argv[1]).read("student/练习.html"))', path,
  ], {maxBuffer: 30000000, encoding: 'utf8'});
  const data = html.split('<script id="data" type="application/json">')[1].split('</script>')[0];
  const script = html.split('<script>')[1].split('</script>')[0];
  const controls = {};
  const document = {
    createElement: element,
    getElementById: id => controls[id] ??= element('div', id),
  };
  document.getElementById('data').textContent = data;
  const context = vm.createContext({document});
  vm.runInContext(script, context);
  const {search, cards, sheet, print, next} = controls;
  function lookup(query) {
    search.value = query;
    search.events.input();
    return Array.from(vm.runInContext('results', context), row => row.id);
  }
  const {rows} = JSON.parse(data);
  assert.equal(lookup('').length, rows.length);
  const lessons = rows.filter(r => r.kind === '原创课堂题');
  assert.equal(lessons.length, count);
  for (const group of lessons) {
    assert.deepEqual(lookup(group.id.toLowerCase()), [group.id]);
    assert.equal(cards.children[0].children.filter(c => c.tag === 'section').length, 2);
    sheet.checked = true;
    sheet.events.change();
    assert.equal(print.textContent, '打印 ' + group.id + ' 答题纸');
    for (const q of group.questions) assert.deepEqual(lookup(q), [group.id]);
    const origin = group.id.slice(1);
    // M0035 also occurs in QM0035 on unrelated cards.
    assert.deepEqual(lookup(origin), [origin, group.id]);
    assert.deepEqual(lookup(origin + ' 原创课堂题'), [group.id]);
  }
  if (name === 'math') assert.deepEqual(lookup('Ｍ００３５'), ['M0035', 'TM0035']);
  assert.equal(lookup('原创课堂题').length, count);
  lookup('');
  next.onclick();
  assert.equal(vm.runInContext('current', context), 2);
  console.log(name, rows.length, 'groups,', lessons.length, 'lesson pairs OK');
}

check('math', 10);
check('english-1-6', 6);
check('english-7-9', 3);
