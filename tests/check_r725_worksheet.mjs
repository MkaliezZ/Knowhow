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

function check(name, count, revision = "R725") {
  const path = fileURLToPath(new URL('../handoff/' + revision + '/Knowhow-' + revision + '-' + name + '.zip', import.meta.url));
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
  if (revision === 'R727') {
    assert.equal(rows.length, count);
    const {new: classroom, bank} = controls;
    const published = JSON.parse(data).questions;
    function visible(id, codes, mode) {
      const card = cards.children.find(c => c.id === id);
      assert.ok(card);
      const blocks = card.children.filter(c => c.tag === 'section');
      assert.equal(blocks.length, codes.length);
      for (const [i, code] of codes.entries()) {
        assert.equal(blocks[i].children[1].children[0].textContent, published[code].prompt);
      }
      sheet.checked = true;
      sheet.events.change();
      assert.equal(print.textContent, '打印 ' + cards.children[0].id + ' ' + mode + ' 答题纸');
    }
    for (const row of rows) {
      assert.deepEqual(lookup(row.id.toLowerCase()), [row.id]);
      classroom.onclick();
      visible(row.id, row.questions, '课堂');
      bank.onclick();
      visible(row.id, row.bank, '复习');
      for (const id of row.questions) {
        assert.deepEqual(lookup(id), [row.id]);
        visible(row.id, row.questions, '课堂');
      }
      for (const id of row.bank) {
        assert.deepEqual(lookup(id), rows.filter(r => r.bank.includes(id)).map(r => r.id));
        visible(row.id, row.bank, '复习');
      }
    }
    assert.deepEqual(lookup('Ｐ０２５６'), ['P0256']);
    assert.ok(lookup('加几个十').includes('M0184'));
    assert.equal(lookup('xx-no-matches').length, 0);
    assert.equal(print.disabled, true);
    lookup('');
    next.onclick();
    assert.equal(vm.runInContext('current', context), 2);
    console.log('R727 OK ·', count, 'groups, search, mode switching, paging and printable answer sheets');
    return;
  }
  const lessons = rows.filter(r => r.kind.endsWith('课堂题'));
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
    assert.deepEqual(lookup(origin + ' ' + group.kind), [group.id]);
  }
  if (name === 'math') assert.deepEqual(lookup('Ｍ００３５'), ['M0035', 'TM0035']);
  assert.equal(lookup('课堂题').length, count);
  if (revision === 'R726') {
    assert.equal(lookup('原创课堂题').length, 20);
    assert.equal(lookup('适龄课堂题').length, 2);
    assert.deepEqual(lookup('Ｍ０１８７'), ['M0187', 'TM0187']);
    assert.ok(lookup('十几减9').includes('M0187'));
    assert.ok(lookup('按成人和儿童构成').includes('M0431'));
    assert.ok(lookup('摸球与记录').includes('M1428'));
    assert.ok(lookup('短元音').includes('P0006'));
    assert.ok(lookup('提议').includes('P0205'));
    assert.ok(lookup('Unit 8 讲故事').includes('J0004'));
    assert.ok(lookup('被动语态').includes('J0143'));
  }
  lookup('');
  next.onclick();
  assert.equal(vm.runInContext('current', context), 2);
  console.log(name, rows.length, 'groups,', lessons.length, 'lesson pairs OK');
}

if (process.argv[3] === 'R727') {
  check('handoff', 163, 'R727');
} else if (process.argv[3] === 'R726') {
  check('handoff', 22, 'R726');
} else {
  check('math', 10);
  check('english-1-6', 6);
  check('english-7-9', 3);
}
