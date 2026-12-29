// Each factory owns its controls so reopening a card starts a fresh exercise.
(() => {
  function node(tag, text) {
    const el = document.createElement(tag);
    if (text !== undefined) el.textContent = text;
    return el;
  }

  function button(text, action) {
    const el = node('button', text);
    el.type = 'button';
    el.addEventListener('click', action);
    return el;
  }

  function lab(title, prompt) {
    const box = node('section');
    box.className = 'lab-widget';
    const output = node('output');
    output.setAttribute('aria-live', 'polite');
    box.append(node('h3', title), node('p', prompt), output);
    return {box, output};
  }

  // Keep the alternatives in place when the context changes. Learners can
  // see why a form that fitted one sentence may no longer work.
  function compare(cards, title, prompt, options, cases) {
    studyLabs.register(cards.map(t => '英语/' + t), () => {
      const {box, output} = lab(title, prompt);
      const sentence = node('p');
      sentence.lang = 'en';
      function field(name, items) {
        const label = node('label', name);
        const select = node('select');
        items.forEach(item => select.append(node('option', item)));
        label.append(select);
        box.insertBefore(label, output);
        select.addEventListener('change', update);
        return select;
      }
      const scene = field('情境', cases.map(row => row[0]));
      box.insertBefore(sentence, output);
      const answer = field('填入空格', ['请选择', ...options]);
      function update() {
        const [, model, correct, reason] = cases[scene.selectedIndex];
        const choice = options[answer.selectedIndex - 1];
        sentence.textContent = model.replace('___', choice || '___');
        if (!choice) {
          output.textContent = '先读完整句子，再选择适合空格的词。';
        } else {
          output.textContent = (choice === correct ? '答对了。' : '再试一次。') + reason;
        }
      }
      const reset = button('重新选择', () => {
        answer.selectedIndex = 0;
        update();
        answer.focus();
      });
      box.insertBefore(reset, output);
      update();
      return box;
    });
  }

  studyLabs.register(['英语/间接疑问和宾语从句'], () => {
    const {box, output} = lab('把问句放进另一句话',
      '原问句是 Where is the key? 按顺序点词块，把它接在 Do you know 后面。');
    const pieces = ['is', 'where', 'the key'];
    const order = [];
    const sentence = node('p');
    sentence.lang = 'en';
    const choices = node('div');
    const controls = pieces.map((text, n) => button(text, () => {
      order.push(n);
      update();
    }));
    choices.append(...controls);
    const undo = button('退一步', () => {
      order.pop();
      update();
    });
    const reset = button('重排', () => {
      order.length = 0;
      update();
      controls[0].focus();
    });
    box.insertBefore(sentence, output);
    box.insertBefore(choices, output);
    box.insertBefore(undo, output);
    box.insertBefore(reset, output);
    function update() {
      const words = order.map(n => pieces[n]);
      sentence.textContent = 'Do you know ' + words.join(' ') +
        (order.length === pieces.length ? '?' : ' ___');
      controls.forEach((el, i) => { el.disabled = order.includes(i); });
      undo.disabled = reset.disabled = !order.length;
      if (!order.length) output.textContent = '先找询问地点的词。';
      else if (words[0] !== 'where') output.textContent = '先用 where 引出想问的地点。';
      else if (words[1] === 'is') output.textContent = '从句要用陈述语序，先放主语，再放 is。';
      else if (order.length < pieces.length) output.textContent = '顺序正确。再看看谁是主语，谁是谓语。';
      else output.textContent = '答对了。主句已经在提问，从句保留 where，后面用 the key is。';
    }
    update();
    return box;
  });

  compare(['按时间线索选择动词形式'], '同一个动作发生在什么时候',
    '把同一件事放到不同时间。切换情境时保留原选项，看看动词要不要变。',
    ['painted', 'is painting', 'paints', 'will paint'], [
      ['平时', 'Every Sunday, Mina ___ a sign for the shop.', 'paints',
        'Every Sunday 提示习惯。Mina 是一个人，一般现在时用第三人称单数形式。'],
      ['正在做', 'Look! Mina ___ a sign for the shop right now.', 'is painting',
        'right now 表示此刻正在做，用 is 加动词的 -ing 形式。'],
      ['昨天', 'Yesterday, Mina ___ a sign for the shop.', 'painted',
        'Yesterday 把动作放在已经结束的过去。paint 是规则动词，过去式加 -ed。'],
      ['临时承诺', '“I ___ a sign for you tomorrow,” Mina promises.', 'will paint',
        'Mina 当场承诺明天做这件事。用 will 加动词原形。']
    ]);

  compare(['人称代词的格', '所属关系'], '替 Leo 找一个代词',
    'Leo 是一个男孩。每句空格都与他有关，先看代词在句子里做什么。',
    ['him', 'his', 'he'], [
      ['作主语', 'Leo is happy because ___ won a prize.', 'he',
        'won 前需要表示获奖者的主语，用主格。'],
      ['作宾语', 'Leo won a prize. We cheered for ___.', 'him',
        'for 后面要用宾格，表示大家在为谁欢呼。'],
      ['说明所属', 'Leo put the prize in ___ bag.', 'his',
        'bag 前需要说明是谁的包，用表示所属的形式。'],
      ['代替整个词组', 'My bag is red. Leo says the blue one is ___.', 'his',
        '这里要表达“他的包”。his 可以独立替代 his bag。']
    ]);

  compare(['比较级和最高级'], '三根彩带怎样比',
    '蓝带长 12 厘米，黄带长 18 厘米，红带长 24 厘米。看清比较对象，再确定长短和范围。',
    ['the longest', 'shorter', 'longer', 'the shortest'], [
      ['红带比黄带', 'The red ribbon is ___ than the yellow one.', 'longer',
        '红带比黄带长。than 前用比较级。'],
      ['黄带比红带', 'The yellow ribbon is ___ than the red one.', 'shorter',
        '黄带比红带短。交换比较对象后，比较方向也要变。'],
      ['三根里看红带', 'Of the three ribbons, the red one is ___.', 'the longest',
        '红带的 24 厘米在三根中最长，用带 the 的最高级。'],
      ['三根里看蓝带', 'Of the three ribbons, the blue one is ___.', 'the shortest',
        '蓝带的 12 厘米在三根中最短，用带 the 的最高级。']
    ]);

  compare(['现在进行时的被动语态', '被动语态'], '这座桥正在修吗',
    '桥是被检查的对象。结合通知中的时间提示，给 check 选择合适的形式。',
    ['was checked', 'is checked', 'is being checked', 'will be checked'], [
      ['常规检查', 'The bridge ___ every spring.', 'is checked',
        'every spring 说明这是例行工作。单数主语用 is 加过去分词。'],
      ['正在检查', 'Please wait. The bridge ___ right now.', 'is being checked',
        '此刻正在接受检查。is 后用 being，再接过去分词。'],
      ['已做记录', 'The bridge ___ last Friday.', 'was checked',
        'last Friday 指定过去时间，用 was 加过去分词。'],
      ['用 will 预告下周', 'The bridge ___ next Monday.', 'will be checked',
        '预告下周的检查时，will 后接 be 和过去分词。']
    ]);

  compare(['元音字母和元音组合'], '同样写 oo，读音一样吗',
    '按所给音标给例词归组。book 的元音是 /ʊ/，moon 的元音是 /uː/。',
    ['book', 'moon'], [
      ['food', 'food /fuːd/ → ___', 'moon', 'food 和 moon 的元音都是 /uː/。'],
      ['foot', 'foot /fʊt/ → ___', 'book', 'foot 和 book 的元音都是 /ʊ/。'],
      ['wood', 'wood /wʊd/ → ___', 'book', 'wood 和 book 一样读 /ʊ/。'],
      ['spoon', 'spoon /spuːn/ → ___', 'moon', 'spoon 的 oo 读 /uː/，与 moon 相同。']
    ]);
})();
