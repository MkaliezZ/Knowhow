const byId = (id) => document.getElementById(id);
const filters = byId('filters');
const topics = byId('topics');
const graph = byId('graph');
const profileKey = 'jenny-knowledge-learner';
const knownProfilesKey = 'jenny-knowledge-profiles';
const statusNames = {
  demonstrated: '已展示掌握', inconclusive: '证据不足', needs_practice: '需要补练', unseen: '未测',
};
const states = ['demonstrated', 'inconclusive', 'needs_practice', 'unseen'];
let learner = localStorage.getItem(profileKey);
const knownProfiles = new Map(JSON.parse(localStorage.getItem(knownProfilesKey) || '[]'));
let session = null;
let selected = '';
let selectedTopic = null;
let pageOffset = 0;
let searchSerial = 0;
let facetSerial = 0;
let detailSerial = 0;
let graphSerial = 0;
let zoom = 1;

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function button(label, action, className) {
  const control = element('button', label, className);
  control.type = 'button';
  control.addEventListener('click', () => run(async () => {
    control.disabled = true;
    try { await action(); } finally { control.disabled = false; }
  }));
  return control;
}

async function api(path, data) {
  const options = data === undefined ? {} : {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data),
  };
  const response = await fetch(path, options);
  const body = await response.json();
  if (!response.ok) throw new Error(body.error || '请求失败');
  return body;
}

async function run(action) {
  const notice = byId('notice');
  notice.hidden = true;
  try { await action(); } catch (error) {
    notice.textContent = error.message;
    notice.hidden = false;
  }
}

function switchView(name) {
  if (name !== 'library') detailSerial++;
  for (const section of ['concepts', 'essentials', 'library', 'practice', 'history']) byId(section).hidden = section !== name;
  for (const control of document.querySelectorAll('[data-view]')) {
    if (control.dataset.view === name) control.setAttribute('aria-current', 'page');
    else control.removeAttribute('aria-current');
  }
}

function filterValues() {
  return Object.fromEntries([...new FormData(filters)].filter(([, val]) => val.trim()).map(([key, val]) => [key, val.trim()]));
}

async function loadFacets() {
  const request = ++facetSerial;
  const values = filterValues();
  const params = new URLSearchParams();
  for (const key of ['subject', 'band', 'grade', 'edition', 'volume']) if (values[key]) params.set(key, values[key]);
  const facets = await api('/api/facets?' + params);
  if (request !== facetSerial) return;
  for (const key of ['unit', 'edition', 'volume']) byId(key + '-options').replaceChildren(...facets[key].map(value => {
    const option = element('option'); option.value = value; return option;
  }));
}

function displayedGrade(topic, params) {
  if (topic.band === '学前') {
    const ages = topic.observations.flatMap(item => item.age_range);
    return `${Math.min(...ages)}–${Math.max(...ages)} 岁`;
  }
  const grade = params.get('grade');
  if (grade) return `${grade} 年级`;
  const edition = params.get('edition');
  const volume = params.get('volume');
  if (!edition && !volume) return `${topic.grade} 年级`;
  const band = params.get('band');
  const unit = params.get('unit');
  const grades = new Set();
  for (const placement of topic.editions) {
    if ((edition && edition !== placement.name) || (volume && volume !== placement.volume)) continue;
    if (unit && unit !== (placement.unit || topic.unit) && unit !== placement.chapter) continue;
    const grade = placement.grade ?? topic.grade;
    const [first, last] = placement.grade_range ?? [grade, grade];
    for (let year = first; year <= last; year++) {
      const schoolBand = placement.band ?? (year <= 6 ? '小学' : year <= 9 ? '初中' : '高中');
      if (!band || band === schoolBand) grades.add(year);
    }
  }
  if (grades.size > 1) return '适用多个年级';
  return `${grades.values().next().value ?? topic.grade} 年级`;
}

async function search(append = false) {
  const request = ++searchSerial;
  if (!append) pageOffset = 0;
  const params = new URLSearchParams({ ...filterValues(), offset: pageOffset, limit: 60 });
  const result = await api('/api/topics?' + params);
  if (request !== searchSerial) return;
  if (!append) topics.replaceChildren();
  const groups = new Map();
  for (const topic of result.items) {
    const grade = displayedGrade(topic, params);
    const unit = params.get('unit') || topic.unit;
    const group = `${topic.subject} / ${grade} / ${unit}`;
    if (!groups.has(group)) {
      const section = document.createElement('details');
      section.open = true;
      section.append(element('summary', group));
      groups.set(group, section);
      topics.append(section);
    }
    const control = button(topic.title, () => select(topic.id), 'topic-button');
    control.dataset.topic = topic.id;
    control.setAttribute('aria-pressed', String(topic.id === selected));
    groups.get(group).append(control);
  }
  pageOffset += result.items.length;
  byId('more').hidden = pageOffset >= result.total;
  if (!result.total) topics.append(element('p', '当前库中没有匹配的知识点。'));
}

// Short chapter titles can recur on different pages. Keep each registered
// placement intact instead of sending the chapter back as a text filter.
function practiceKey(kind, entry, grade) {
  return JSON.stringify([kind, grade, entry.name, entry.volume, entry.unit, entry.chapter,
    entry.reference || '', entry.location, [...entry.diagnostic_questions].sort()]);
}

function sciencePdf(topic, entry, pages) {
  if (topic.subject !== '科学' || !entry.reference) return null;
  const page = pages?.[entry.reference];
  // The API omits a link already supplied by this image's reader.
  const existing = entry.reference.includes('/image/') &&
    entry.reader?.match(/^https:\/\/jks-ai\.bdfz\.net\/pdf\/[^/?#]+#page=(\d+)$/);
  if (!page && !existing) return null;
  const link = element('a');
  link.href = page?.url ?? entry.reader;
  link.referrerPolicy = 'no-referrer';
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  if (page && !entry.location.replace(/\s/g, '').includes(`印刷第${page.printed}页`)) {
    link.append(`印刷第 ${page.printed} 页 · `);
  }
  link.append(element('strong', `整册 PDF 第 ${page?.pdf ?? existing[1]} 页`));
  return link;
}

// A catalogue scan identifies a chapter. Only an independently checked
// reading can link that registration to a page in the body of the book.
function itReading(parent, entry, page) {
  if (!page) return;
  if (page.note) parent.append(element('span', page.note, 'it-note'));
  if (!page.url) {
    if (!entry.location.replace(/\s/g, '').includes(`印刷第${page.printed}页`))
      parent.append(` · 书影印刷第 ${page.printed} 页`);
    return;
  }
  const link = element('a');
  link.href = page.url;
  link.referrerPolicy = 'no-referrer';
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.append(element('strong', `${page.note?.includes('未印页码') ? '目录列' : '正文印刷'}第 ${page.printed} 页 · 整册 PDF 第 ${page.pdf} 页`));
  parent.append(page.note ? '　' : ' · ', link);
}

// Secondary textbooks and core science share the same page metadata.
function passageLinks(parent, passage) {
  const append = (label, page) => {
    const link = element('a', `${label} · 印刷第 ${page.printed} 页（PDF 第 ${page.pdf} 页）`);
    link.href = page.url;
    link.referrerPolicy = 'no-referrer';
    parent.append(' · ', link, '　', page.note);
  };
  append(passage.scope === 'context' ? '情境阅读' : '同版正文', passage);
  for (const page of passage.supplements) append('补读', page);
}

const socialBooks = new Set(['历史', '道德与法治', '思想政治']);
const seniorBooks = new Set(['物理', '化学', '地理', '生物', '技术与工程', '历史', '思想政治']);

// Keep the registered wording for the API. Some original captions called an
// unnumbered unit opener a printed page, even when only the scan shows a digit.
function pageLocation(topic, entry, page) {
  if (topic.subject === '地理' && /未印页码|图面上不可辨/.test(page?.note)) {
    // Only the opening folio is inferred. The explanation can cite printed neighbours.
    return entry.location.replace(/^(学生书|教材)?印刷第/, '$1书中页序第');
  }
  if (topic.subject === '科学' && page?.note?.includes('未印页码'))
    return entry.location.replace(/^印刷第/, '书中页序第');
  if (!socialBooks.has(topic.subject) || !page?.note?.includes('未印页码')) return entry.location;
  return entry.location.replace(/^印刷第\s*(\d+)\s*页/, '单元首页序 $1');
}

// These ten page anchors and the old platform reader point to one restricted file.
function engineeringWarning(topic, entry) {
  return topic.subject === '技术与工程'
    && entry.reader === 'https://v2.ykt.cbern.com.cn/65/document/d3d40d32a1bf11ec9c6bfa20200f090a/pdf.pdf'
    && entry.reference?.startsWith(entry.reader + '#page=') ? '（上次访问受限）' : '';
}

function bookFolio(page) {
  if (page.printed === 0 && page.note?.startsWith('卷末独立图版')) return '卷末独立图版 · 元素周期表';
  if (page.note?.startsWith('绪论单独编页')) return '绪论第 ' + page.printed + ' 页';
  if (page.note?.startsWith('目录列第 1 页，页脚实印 3')) return '目录第 1 页 · 实印 3';
  return '第 ' + page.printed + ' 页';
}

function physicsReading(parent, entry, page, inPicker = false, warning = '') {
  if (!page) return;
  if (page.note) parent.append(element('span', page.note, 'it-note'));
  if (warning) parent.append('请打开已核对的整册 PDF。');
  const label = /未印页码|图面上不可辨/.test(page.note)
    ? (page.note.includes('目录仅列') ? '按下一课首页定位' : page.note.includes('目录') ? '目录与邻页定位' : '相邻定位')
    : (page.pdf ? '正文印刷' : '书影');
  const map = page.note?.match(/^(附图 [12]) 未印页码/);
  const folio = map ? map[1] + ' · 册内序号 ' + page.printed
    : (page.printed === 0 || /^(绪论单独编页|目录列第 1 页，页脚实印 3)/.test(page.note) ? '' : label) + bookFolio(page);
  const number = element('strong', page.printed === 0 && !page.note?.startsWith('卷末独立图版')
    ? '目录后导问 · PDF第' + page.pdf + '页'
    : folio + (page.pdf ? ' · 整册 PDF 第 ' + page.pdf + ' 页' : ''));
  const addLink = (url, content) => {
    const link = element('a');
    link.href = url;
    link.referrerPolicy = 'no-referrer';
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.append(content);
    parent.append(link);
  };
  parent.append(page.note ? '　' : ' · ');
  // The picker shows the original reference only. The source list also shows the reader.
  const shown = url => url === entry.reference || (!inPicker && url === entry.reader);
  if (!page.url || shown(page.url)) {
    parent.append(number);
  } else {
    addLink(page.url, number);
  }
  if (page.continuation) {
    const next = page.continuation;
    parent.append(' · ');
    addLink(next.url, element('strong', `续页 · 印刷第 ${next.printed} 页（PDF ${next.pdf}）`));
  }
  const image = page.scan?.match(/\/image\/(\d+)\.jpg$/);
  if (image && !shown(page.scan) && page.scan !== page.url) {
    parent.append(' · ');
    addLink(page.scan, '国家平台第 ' + image[1] + ' 图');
  }
}

function matchesBook(scope, entry, grade, band) {
  return (!scope.grade || Number(scope.grade) === grade) && (!scope.band || scope.band === band)
    && (!scope.edition || scope.edition === entry.name) && (!scope.volume || scope.volume === entry.volume);
}

function matchesUnit(scope, topic, entry) {
  return !(scope.edition || scope.volume) || !scope.unit
    || scope.unit === (entry.unit || topic.unit) || scope.unit === entry.chapter;
}

// A section opener may refer to several exercises on later pages. Select the
// actual exercise registration so a read-only reference can never start a test.
function seniorExercises(parent, topic, reading, indices, pages) {
  const grade = reading.grade ?? topic.grade;
  if (grade < 10 || reading.diagnostic_questions?.length) return;
  const scope = filterValues();
  const seen = new Set();
  const choices = [];
  for (const index of indices) {
    const entry = topic.editions[index];
    if ((entry.grade ?? topic.grade) !== grade || entry.name !== reading.name
        || entry.volume !== reading.volume || !pages[index]) continue;
    if (!matchesBook(scope, entry, grade, entry.band ?? '高中') || !matchesUnit(scope, topic, entry)) continue;
    const key = JSON.stringify([entry.reference, [...entry.diagnostic_questions].sort()]);
    if (seen.has(key)) continue;
    seen.add(key);
    choices.push({ entry, page: pages[index] });
  }
  choices.forEach(({entry, page}, i) => {
    const caption = choices.length === 1 ? '同册练习' : '同册练习 ' + (i + 1);
    const open = button(caption + ' · ' + bookFolio(page), async () => {
      await select(topic.id, true, practiceKey('page', entry, grade));
      byId('detail').querySelector('.page-picker button.primary')?.focus();
    }, 'source-practice');
    open.title = pageLocation(topic, entry, page);
    parent.append(' ', open);
  });
}

// Keep the registered URL for practice even when the full file opens a verification page.
function electiveScans(parent, elective) {
  if (!elective) return;
  const row = element('span', undefined, 'elective-scans');
  const add = (label, href, cls) => {
    const link = element('a', label, cls);
    link.href = href;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.referrerPolicy = 'no-referrer';
    row.append(link);
  };
  row.append('　旧版地理选修 ' + elective.book + '　');
  elective.pages.forEach((p, i) => {
    if (i) row.append(' · ');
    add('书影 ' + p.image, p.url, 'scan');
    row.append(p.printed == null ? '（目录起页 ' + p.contents_page + '，书影未见页码）'
      : '（印刷第 ' + p.printed + ' 页' + (p.pdf == null ? '，整册缺页' : '，PDF ' + p.pdf) + '）');
  });
  row.append('　');
  add('学校附件页', elective.catalog, 'catalog');
  row.append('（下载可能需要验证码）');
  parent.append(row);
}

// A lesson may list only selected pages. Preserve the one used for starting
// practice independently of the links for reading the rest of the lesson.
function bookSpan(parent, entry, span, inPicker = false) {
  if (!span) return;
  const row = element('span', undefined, 'book-span');
  row.append(span.book_grade ? '　原书 ' + span.book_grade + ' 年级 · ' : '　');
  if (span.pages.length > 1) row.append('本条涉及的书页　');
  span.pages.forEach(([printed, pdf], i) => {
    if (i) row.append(' · ');
    const url = span.base + '#page=' + pdf;
    const title = span.labels?.[i];
    const label = (title ? title + ' · ' : '') +
      (printed == null ? '未印页码' : '书中第 ' + printed + ' 页') + '（PDF ' + pdf + '）';
    if (url === entry.reference || (!inPicker && url === entry.reader)) {
      row.append(element('strong', label));
    } else {
      const link = element('a', label);
      link.href = url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.referrerPolicy = 'no-referrer';
      row.append(link);
    }
  });
  if (span.note) row.append('　' + span.note);
  parent.append(row);
}

function pagePicker(topic, indices, kind, pick, sciencePages, curriculum = false, bookPages, spans, electives, lessons) {
  const fixed = kind === 'page';
  const it = topic.subject === '信息科技';
  const secondary = seniorBooks.has(topic.subject);
  const byPage = it || secondary || socialBooks.has(topic.subject);
  const scope = pick === null ? filterValues() : {};
  let preselected;
  const groups = new Map();
  for (const index of indices) {
    const entry = topic.editions[index];
    if (byPage && !matchesUnit(scope, topic, entry)) continue;
    const year = entry.grade ?? topic.grade;
    const [low, high] = entry.grade_range ?? [year, year];
    for (let grade = low; grade <= Math.min(it || secondary || electives?.[index] ? 12 : 9, high); grade++) {
      const band = entry.band ?? (grade <= 6 ? '小学' : grade <= 9 ? '初中' : '高中');
      if (!matchesBook(scope, entry, grade, band)) continue;
      const label = [grade + ' 年级', band, entry.name, entry.volume].join(' · ');
      if (!groups.has(label)) groups.set(label, []);
      const rows = groups.get(label);
      const selected = pick !== null && practiceKey(kind, entry, grade) === pick;
      // Long and short chapter labels may describe the same science activity.
      // A deep link still submits the exact placement it requested.
      const key = fixed && (topic.subject === '科学' || byPage) && entry.reference
        ? JSON.stringify([entry.reference, [...entry.diagnostic_questions].sort()]) : null;
      const duplicate = key ? rows.findIndex(row => row.key === key) : -1;
      const position = duplicate < 0 ? rows.length : duplicate;
      if (selected) preselected = { label, index: position };
      if (selected || duplicate < 0) rows[position] = { entry, grade, key, index };
    }
  }
  if (!groups.size || (pick !== null && !preselected)) return null;

  const box = element('section', undefined, curriculum ? 'page-picker curriculum-picker' : 'page-picker');
  const book = element('select');
  const page = element('select');
  const title = element('label', curriculum ? '选练年级和学段' : '选练年级和教材');
  const place = element('label', curriculum ? '课标页和任务' : '本册可练栏目');
  title.append(book);
  place.append(page);
  const note = element('p', undefined, 'meta');
  note.setAttribute('aria-live', 'polite');
  const caption = (entry, index) => pageLocation(topic, entry, bookPages?.[index] ?? spans?.[index]);
  const start = button(curriculum ? '按课标练习' : fixed ? '按此页练习' : '按此栏练习', () => {
    const { entry, grade, index } = groups.get(book.value)[Number(page.value)];
    showStart({ [kind]: {
      topic: topic.id, grade, edition: entry.name, volume: entry.volume, unit: entry.unit,
      chapter: entry.chapter, reference: entry.reference || '', diagnostic_questions: entry.diagnostic_questions,
    } }, caption(entry, index));
  }, 'primary');
  const prompts = () => {
    start.disabled = !page.value;
    note.replaceChildren();
    box.querySelector('.source-supplement')?.remove();
    if (!page.value) {
      note.textContent = fixed ? '同名栏目可能跨页。请按页码和学习任务选一组。'
        : '这些题组没有可直达的固定教材页。请按栏目和任务选一组。';
      return;
    }
    const { entry, grade, index } = groups.get(book.value)[Number(page.value)];
    if (lessons?.[index]) note.after(sourceReading(lessons[index]));
    if (!fixed) note.append('按栏目选题，未绑定固定教材页。');
    note.append(caption(entry, index));
    if (!entry.reference) return;
    if (curriculum && entry.grade > topic.grade) {
      note.append(`。这是${entry.grade}年级拓展题，知识点从${topic.grade}年级开始学习。`);
    }
    const warning = engineeringWarning(topic, entry);
    const source = element('a', curriculum ? '查看课标原页' : fixed ? '核对原页' + warning : '查看参考资料');
    source.href = entry.reference;
    source.target = '_blank';
    source.rel = 'noopener noreferrer';
    note.append('　', source);
    const reading = !it && bookPages?.[index];
    const pdf = fixed && !reading && sciencePdf(topic, entry, sciencePages);
    if (pdf) note.append(' · ', pdf);
    if (it) itReading(note, entry, bookPages?.[index]);
    if (reading) physicsReading(note, entry, reading, true, warning);
    bookSpan(note, entry, spans?.[index], true);
    electiveScans(note, electives?.[index]);
    if (electives?.[index] && grade !== topic.grade)
      note.append(' · 知识点主年级为 ' + topic.grade + ' 年级。');
    if (reading && socialBooks.has(topic.subject)) note.append('　书影缺图时请看整册 PDF。');
    if (socialBooks.has(topic.subject)) {
      if (topic.grade !== grade) note.append(' · 知识点主年级为 ' + topic.grade + ' 年级。');
    } else if (secondary) {
      if (topic.grade > (entry.grade ?? topic.grade)) {
        note.append(' · 知识点主年级为 ' + topic.grade + ' 年级，建议在该年级复习。');
      }
    }
  };
  const populate = () => {
    const rows = groups.get(book.value);
    page.replaceChildren();
    if (rows.length > 1) {
      const hint = element('option', fixed ? '请选择栏目和页码' : '请选择栏目和任务');
      hint.value = '';
      page.append(hint);
    }
    rows.forEach(({entry, index}, i) => {
      const option = element('option', curriculum ? entry.chapter : [entry.chapter, caption(entry, index)].join(' · '));
      option.value = String(i);
      page.append(option);
    });
    prompts();
  };
  for (const key of groups.keys()) book.append(element('option', key));
  box.append(element('h3', curriculum ? '按科学课标练习' : fixed ? '按教材页练习' : '按栏目练习'),
    title, place, note, start);
  book.addEventListener('change', populate);
  page.addEventListener('change', prompts);
  if (preselected) book.value = preselected.label;
  populate();
  if (preselected) {
    page.value = String(preselected.index);
    prompts();
  }
  return box;
}

function standardPanel(clauses) {
  const panel = element('details', undefined, 'standard-pages');
  const count = new Set(clauses.flatMap(row => row.questions)).size;
  panel.append(element('summary', `查看课标原页 · ${clauses.length} 条要求 · 本知识点 ${count} 题`));
  for (const row of clauses) {
    const item = element('section');
    // Strip the historical page label. The checked span may include a continuation.
    const name = row.section.replace(/（(?:印刷)?第 *[\d–—-]+ *页）$| · 印刷第[\d–—-]+页/g, '');
    item.append(element('p', row.title, 'meta'), element('h3', name), element('p', row.outcome));
    const refs = element('p', undefined, 'source');
    for (const page of row.pages) {
      const link = element('a', `印刷第 ${page.printed} 页（PDF ${page.pdf}）`);
      link.href = page.url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      refs.append(link);
    }
    refs.append(element('span', `直接对应 ${row.questions.length} 题`));
    item.append(refs);
    panel.append(item);
  }
  return panel;
}

function sourceLink(label, url) {
  const anchor = element('a', label);
  anchor.href = url;
  anchor.target = '_blank';
  anchor.rel = 'noopener noreferrer';
  return anchor;
}

function sourceReading({ id, title, note, links }, code) {
  const box = element('details', undefined, id ? 'source-note' : 'source-supplement');
  if (id) {
    box.dataset.code = id;
    box.open = id === code;
  }
  box.append(element('summary', id ? '原件查证 · ' + id + ' · ' + title : title));
  const reading = element('div', undefined, 'source-reading');
  if (note) reading.append(element('p', note));
  for (const item of links) reading.append(sourceLink(item.label, item.url));
  box.append(reading);
  return box;
}

// Sessions post the registered editions. Supplementary pages or video
// timestamps belong to the linked material and do not start sessions.
function sourcePair(topic, pair, open) {
  const box = element('details', undefined, 'source-pair');
  box.dataset.code = pair.id;
  box.open = open;
  box.append(element('summary', '原件对读 · ' + pair.id + ' · ' + pair.status));
  const sides = element('div', undefined, 'source-columns');
  const shared = topic.editions[pair.registered.index].diagnostic_questions?.length &&
    JSON.stringify(topic.editions[pair.registered.index].diagnostic_questions)
      === JSON.stringify(topic.editions[pair.parallel.index].diagnostic_questions);
  for (const side of ['registered', 'parallel']) {
    const { index, url, locator } = pair[side];
    const e = topic.editions[index];
    const title = side === 'registered' ? '原登记' : '另册';
    const grade = e.grade_range?.join('–') ?? e.grade ?? topic.grade;
    const panel = element('section', undefined, 'source-side');
    panel.dataset.side = side;
    panel.append(element('h3', title + ' · ' + grade + ' 年级'),
      sourceLink([e.name, e.volume].join(' · '), url), element('p', locator));
    if (side === 'registered' && pair.extra)
      panel.append(sourceLink(pair.extra.label, pair.extra.url));
    if (e.diagnostic_questions?.length === 2) {
      const label = [pair.id, title, grade + ' 年级', e.name, e.volume, locator].join(' · ');
      panel.append(button('练习' + title + '题组', () => showStart({ reading: {
        topic: topic.id, code: pair.id, side, index, reference: e.reference,
        diagnostic_questions: e.diagnostic_questions,
      } }, label), 'source-practice'));
    } else panel.append(element('span', '仅供阅读', 'meta'));
    sides.append(panel);
  }
  box.append(sides);
  if (shared) box.append(element('p', '两份材料题号相同，任选一组即可。', 'meta'));
  box.append(element('p', pair.discussion, 'comparison-prompt'));
  if (pair.supplement) box.append(sourceReading(pair.supplement));
  return box;
}

async function select(id, updateHash = true, pick = null) {
  const request = ++detailSerial;
  const result = await api('/api/topics/' + encodeURIComponent(id));
  if (request !== detailSerial) return;
  const { topic, source, sample_questions: samples } = result;
  selected = id;
  selectedTopic = topic;
  switchView('library');
  if (updateHash) history.replaceState(null, '', '#topic=' + encodeURIComponent(id));
  for (const control of topics.querySelectorAll('button')) control.setAttribute('aria-pressed', String(control.dataset.topic === id));
  const detail = byId('detail');
  const level = topic.band === '学前' ? displayedGrade(topic, new URLSearchParams()) : `建议 ${topic.grade} 年级`;
  detail.replaceChildren(element('p', `${topic.subject} · ${topic.band} · ${level} · ${topic.unit}`, 'meta'),
    element('h2', topic.title, 'lesson-title'), element('p', topic.goal), element('p', topic.explanation));
  if (topic.mentor) detail.append(element('p', `语音课堂人物 ${topic.mentor}`, 'meta'));
  const citation = element('p', undefined, 'source');
  const url = element('a', source.label);
  url.href = source.url;
  url.referrerPolicy = 'no-referrer';
  citation.append(url, ` · ${topic.section}`);
  detail.append(citation);
  if (result.standard_pages?.length) detail.append(standardPanel(result.standard_pages));
  const code = filters.elements.q.value.trim().toUpperCase();
  if (result.reference_note) detail.append(sourceReading(result.reference_note, code));
  if (result.source_pairs?.length) {
    const pairs = result.source_pairs;
    const active = pairs.find(p => p.id === code) ?? pairs[0];
    for (const pair of pairs) detail.append(sourcePair(topic, pair, pair === active));
  }
  let matched = false;
  const bookPages = topic.subject === '物理' ? result.physics_pages
    : socialBooks.has(topic.subject) ? result.social_pages
    : topic.subject === '技术与工程' ? result.engineering_pages
    : topic.subject === '化学' ? result.chemistry_pages
    : topic.subject === '地理' ? result.geography_pages
    : topic.subject === '生物' ? result.biology_pages
    : topic.subject === '科学' ? result.primary_pages
    : topic.subject === '信息科技' ? result.it_pages : undefined;
  // Keep the registration, image, and any page-number qualifications.
  for (const [index, volume] of Object.entries(result.volume_pages || {})) {
    const page = bookPages?.[index];
    if (page && !page.url && page.printed === volume.printed) {
      bookPages[index] = {...page, ...volume};
    }
  }
  const textbooks = [], standards = [];
  for (const index of result.practice_pages || []) {
    const standard = topic.subject === '科学' && topic.editions[index].name === 'Knowhow 义教科学课标补充';
    (standard ? standards : textbooks).push(index);
  }
  for (const [kind, indices, curriculum] of [
    ['page', textbooks], ['page', standards, true], ['section', result.practice_sections],
  ]) {
    if (!indices?.length) continue;
    const picker = pagePicker(topic, indices, kind, pick, result.science_pages, curriculum,
      bookPages, result.book_spans, result.elective_scans, result.lesson_readings);
    if (picker) {
      detail.append(picker);
      matched = true;
    }
  }
  if (pick !== null) {
    if (!matched) detail.append(element('p', '这条练习链接与当前教材记录不符，请重新选择。', 'meta'));
    detail.append(button('查看此知识点的其他练习', () => select(id)));
  }
  for (const [index, edition] of topic.editions.entries()) {
    const itPage = topic.subject === '信息科技' && result.it_pages?.[index];
    const page = bookPages?.[index] ?? result.book_spans?.[index];
    const label = [edition.name, edition.band, edition.volume, pageLocation(topic, edition, page)].filter(Boolean).join(' · ');
    const location = element('p', edition.reference ? undefined : label, 'source');
    if (edition.reference) {
      const reading = topic.subject !== '信息科技' && bookPages?.[index];
      const pdf = !reading && sciencePdf(topic, edition, result.science_pages);
      const warning = engineeringWarning(topic, edition);
      const link = pdf && pdf.href === edition.reader ? pdf : element('a', edition.reader ? label + ' · 平台阅读' + warning : label);
      if (link === pdf) link.prepend(label, ' · ');
      else {
        link.href = edition.reader || edition.reference;
        link.referrerPolicy = 'no-referrer';
      }
      location.append(link);
      if (edition.reader && edition.reader !== edition.reference) {
        const catalogue = itPage?.note && edition.location.includes('目录') && !edition.diagnostic_questions?.length;
        const original = element('a', catalogue ? '打开目录' : '打开原页' + warning);
        original.href = edition.reference;
        original.referrerPolicy = 'no-referrer';
        location.append(' · ', original);
      }
      if (pdf && link !== pdf) location.append(' · ', pdf);
      if (itPage) itReading(location, edition, itPage);
      if (reading) physicsReading(location, edition, reading, false, warning);
      bookSpan(location, edition, result.book_spans?.[index]);
      electiveScans(location, result.elective_scans?.[index]);
      if (reading && seniorBooks.has(topic.subject)) seniorExercises(location, topic, edition, textbooks, bookPages);
      const passage = result.reading_pages?.[index];
      if (passage) passageLinks(location, passage);
      if (edition.reader) {
        const copy = button('复制原页地址', async () => {
          try {
            await navigator.clipboard.writeText(edition.reference);
            copy.textContent = '原页地址已复制';
          } catch {
            const address = element('input');
            address.readOnly = true;
            address.value = edition.reference;
            address.setAttribute('aria-label', '原页地址');
            copy.replaceWith(address);
            address.focus();
            address.select();
          }
        }, 'source-copy');
        copy.setAttribute('aria-live', 'polite');
        location.append(' ', copy);
      }
    }
    detail.append(location);
    const lesson = result.lesson_readings?.[index];
    if (lesson) detail.append(sourceReading(lesson));
  }
  if (samples.length) {
    const example = document.createElement('details');
    example.append(element('summary', '看看例题'));
    for (const item of samples) {
      const answer = document.createElement('details');
      answer.append(element('summary', '查看答案'), element('p', item.solution), element('p', item.feedback));
      example.append(element('p', item.prompt));
      if (item.figure) example.append(drawFigure(item.figure));
      if (item.audio) example.append(audioPlayer(item.audio));
      example.append(answer);
    }
    detail.append(example);
  }
  if (topic.observations?.length) {
    for (const item of topic.observations) {
      const observation = element('details');
      observation.open = topic.observations.length === 1;
      const label = item.age_range ? `${item.age_range.join('–')} 岁日常活动观察` : '入学适应观察';
      observation.append(element('summary', label), element('p', item.activity),
        element('p', `观察表现　${item.look_for}`), element('p', `成人支持　${item.support}`));
      detail.append(observation);
    }
  } else {
    detail.append(button('测一下这个知识点', () => showStart({ topic: id }), 'primary'));
  }
  byId('graph-area').hidden = false;
  await loadGraph();
}

async function loadGraph() {
  if (!selected) return;
  const request = ++graphSerial;
  const result = await api(`/api/topics/${encodeURIComponent(selected)}/graph?before=${byId('depth').value}&after=1`);
  if (request !== graphSerial) return;
  const columns = new Map([[selected, 0]]);
  const incoming = new Map();
  for (const link of result.links) {
    if (!incoming.has(link.unlocks)) incoming.set(link.unlocks, []);
    incoming.get(link.unlocks).push(link);
  }
  for (const node of [...result.nodes].reverse()) {
    const depth = columns.get(node.id);
    if (depth === undefined || depth > 0) continue;
    for (const link of incoming.get(node.id) || []) {
      columns.set(link.prerequisite, Math.min(columns.get(link.prerequisite) ?? 0, depth - 1));
    }
  }
  for (const link of result.links.filter(item => item.prerequisite === selected)) {
    if (!columns.has(link.unlocks)) columns.set(link.unlocks, 1);
  }
  drawDiagram(graph, result.nodes, result.links, columns, selected);
  const connections = crossSubjectConnections(result.nodes, result.links);
  byId('graph-cross-subject').replaceChildren(...(connections ? [connections] : []));
  setZoom(zoom);
}

function crossSubjectConnections(nodes, links) {
  const points = new Map(nodes.map(node => [node.id, node]));
  const entries = element('ul');
  for (const link of links) {
    const before = points.get(link.prerequisite);
    const after = points.get(link.unlocks);
    if (!before?.subject || !after?.subject || before.subject === after.subject) continue;
    const item = element('li');
    const relation = link.strength === 'required' ? '必要先修' : '有帮助的先修';
    const beforeButton = button(`${before.subject} · ${before.title}`, () => select(before.id));
    const afterButton = button(`${after.subject} · ${after.title}`, () => select(after.id));
    item.append(beforeButton, ` → ${relation} → `, afterButton, element('p', link.reason));
    entries.append(item);
  }
  if (!entries.childElementCount) return null;
  const details = element('details', undefined, 'cross-subject-links');
  details.open = true;
  details.append(element('summary', '跨学科关联'), entries);
  return details;
}

function drawDiagram(container, nodes, links, columns, current, roots = new Set()) {
  const diagram = element('div', undefined, 'diagram');
  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  diagram.append(canvas);
  const boxes = new Map();
  const subjects = new Map(nodes.map(node => [node.id, node.subject]));
  const depths = [...new Set(columns.values())].sort((a, b) => a - b);
  for (const depth of depths) {
    const layer = element('div', undefined, 'layer');
    for (const node of nodes.filter(item => columns.get(item.id) === depth)) {
      const control = button(node.title, () => select(node.id));
      if (node.subject) control.prepend(element('small', node.subject, 'diagram-subject'));
      if (node.id === current) control.setAttribute('aria-current', 'true');
      if (roots.has(node.id)) {
        control.classList.add('root-gap');
        control.setAttribute('aria-label', `${node.subject ? node.subject + '，' : ''}${node.title}，已定位的先修缺口`);
      }
      boxes.set(node.id, control);
      layer.append(control);
    }
    diagram.append(layer);
  }
  container.replaceChildren(diagram);
  container.dataset.width = diagram.scrollWidth;
  canvas.width = diagram.scrollWidth;
  canvas.height = diagram.scrollHeight;
  const ctx = canvas.getContext('2d');
  ctx.lineWidth = 1.5;
  for (const link of links) {
    const start = boxes.get(link.prerequisite);
    const end = boxes.get(link.unlocks);
    if (!start || !end) continue;
    const x = start.offsetLeft + start.offsetWidth;
    const y = start.offsetTop + start.offsetHeight / 2;
    const endX = end.offsetLeft;
    const endY = end.offsetTop + end.offsetHeight / 2;
    ctx.strokeStyle = subjects.get(link.prerequisite) === subjects.get(link.unlocks) ? '#57858e' : '#8b5728';
    ctx.setLineDash(link.strength === 'helpful' ? [5, 5] : []);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo((x + endX) / 2, y, (x + endX) / 2, endY, endX, endY);
    ctx.stroke();
  }
}

function setZoom(value) {
  zoom = Math.min(1.6, Math.max(0.55, value));
  if (graph.firstElementChild) graph.firstElementChild.style.zoom = zoom;
}

let drag = null;
graph.addEventListener('pointerdown', (event) => {
  if (event.target.closest('button') || event.pointerType !== 'mouse') return;
  drag = { x: event.clientX, y: event.clientY, left: graph.scrollLeft, top: graph.scrollTop };
  graph.setPointerCapture(event.pointerId);
});
graph.addEventListener('pointermove', (event) => {
  if (!drag) return;
  graph.scrollLeft = drag.left + drag.x - event.clientX;
  graph.scrollTop = drag.top + drag.y - event.clientY;
});
for (const name of ['pointerup', 'pointercancel', 'lostpointercapture']) graph.addEventListener(name, () => { drag = null; });

function diagnosePath(id) {
  const base = `/api/learners/${encodeURIComponent(learner)}/diagnoses`;
  return id ? `${base}/${encodeURIComponent(id)}` : base;
}

function remember(profile) {
  learner = profile.id;
  localStorage.setItem(profileKey, learner);
  knownProfiles.set(profile.id, profile.nickname);
  localStorage.setItem(knownProfilesKey, JSON.stringify([...knownProfiles]));
}

function showStart(config = {}, location = '') {
  const page = config.page || config.section;
  const single = config.topic || page || config.reading;
  switchView('practice');
  const quiz = byId('quiz');
  const scope = filterValues();
  if (!single && (scope.band === '学前' || scope.subject === '学前发展与幼小衔接')) {
    quiz.replaceChildren(element('p', '当前范围提供日常活动观察。请打开目录中的目标查看活动与支持方法。'),
      button('返回目录', () => switchView('library')));
    return;
  }
  const actions = element('div', undefined, 'actions');
  const budget = element('input');
  budget.type = 'number'; budget.min = 2; budget.max = 100; budget.value = 16;
  const budgetLabel = element('label', '最多答几题');
  budgetLabel.append(budget);
  if (page || config.reading) budget.value = 2;
  else actions.append(budgetLabel);
  let nickname;
  if (!learner) {
    nickname = element('input');
    nickname.value = '本机学习者'; nickname.maxLength = 24;
    const label = element('label', '学习档案昵称');
    label.append(nickname);
    actions.append(label);
  }
  actions.append(button('开始诊断', async () => {
    if (!budget.reportValidity()) return;
    if (!learner) {
      remember(await api('/api/learners', { nickname: nickname.value }));
    }
    session = await api(diagnosePath(), { ...(single ? config : { scope: {
      ...scope, ...(scope.grade ? { grade: Number(scope.grade) } : {}),
    } }), budget: Number(budget.value) });
    renderQuiz();
  }, 'primary'));
  quiz.replaceChildren(element('h2', single ? selectedTopic?.title : '按目录筛选的范围测评'),
    element('p', config.reading ? location + ' · 只练所选材料的一道基础题和一道迁移题。'
      : page ? [page.grade + ' 年级', page.edition, page.volume, page.chapter, location,
      config.section ? '只从所选栏目抽取一道基础题和一道迁移题。此组未绑定固定教材页。'
        : '只从所选页抽取一道基础题和一道迁移题。'].join(' · ') : config.topic ? '先做当前知识点的题。答题结果可能引导你检查先修知识。' :
      (Object.values(scope).join(' · ') || '当前库的全部学科'), 'meta'), actions);
}

function audioPlayer(name) {
  const player = element('audio');
  player.controls = true;
  player.preload = 'metadata';
  player.setAttribute('aria-label', '播放题目录音');
  player.src = '/audio/' + encodeURIComponent(name);
  const link = element('a', '打开题目录音');
  link.href = player.src;
  player.append(link);
  player.addEventListener('error', () => player.replaceWith(link));
  return player;
}

function drawFigure(figure) {
  const group = element('figure', undefined, 'question-figure');
  const canvas = element('canvas');
  canvas.width = figure.width;
  canvas.height = figure.height;
  canvas.setAttribute('aria-hidden', 'true');
  const pen = canvas.getContext('2d');
  pen.strokeStyle = '#004e61';
  pen.fillStyle = '#19252b';
  pen.lineWidth = 2;
  pen.font = '15px sans-serif';
  for (const mark of figure.marks) {
    if (mark.type === 'line') {
      pen.beginPath(); pen.moveTo(...mark.from); pen.lineTo(...mark.to); pen.stroke();
    } else if (mark.type === 'rectangle') {
      pen.strokeRect(...mark.from, mark.to[0] - mark.from[0], mark.to[1] - mark.from[1]);
    } else if (mark.type === 'dot') {
      pen.beginPath(); pen.arc(...mark.at, 4, 0, Math.PI * 2); pen.fill();
    } else if (mark.type === 'label') {
      pen.fillText(mark.text, ...mark.at);
    }
  }
  group.append(canvas, element('figcaption', figure.caption));
  return group;
}

function renderQuiz(correction, answeredAudio) {
  const quiz = byId('quiz');
  quiz.replaceChildren();
  if (correction) {
    quiz.append(element('p', `${correction.correct ? '答对了。' : '这题需要再练。'}${correction.feedback}`, 'feedback'));
    if (answeredAudio) quiz.append(audioPlayer(answeredAudio));
    quiz.append(button(session.next ? '下一题' : '查看诊断报告', () => renderQuiz(), 'primary'));
    return;
  }
  if (!session.next) { showReport(quiz); return; }
  const item = session.next;
  quiz.append(element('p', `已作答 ${session.report.answered} 题 / 上限 ${session.report.budget} 题`, 'meta'),
    element('h2', session.names[item.topic] || item.topic), element('p', item.prompt, 'question'));
  if (item.figure) quiz.append(drawFigure(item.figure));
  if (item.audio) quiz.append(audioPlayer(item.audio));
  const form = element('form');
  const field = element('div');
  if (item.options) {
    for (const option of item.options) {
      const input = element('input');
      input.type = 'radio'; input.name = 'answer'; input.value = option; input.required = true;
      const label = element('label', undefined, 'option');
      label.append(input, document.createTextNode(option));
      field.append(label);
    }
  } else {
    const input = element('input');
    const isText = item.type === 'text';
    input.inputMode = isText ? 'text' : 'decimal';
    input.name = 'answer'; input.required = true;
    if (isText) {
      input.spellcheck = false;
      input.autocapitalize = 'off';
      input.autocomplete = 'off';
      input.maxLength = 150;
    }
    const label = element('label', isText ? '填写简短答案' : (item.unit ? `答案（${item.unit}）` : '填写数值'));
    label.append(input);
    field.append(label);
  }
  let hintUsed = false;
  const hint = document.createElement('details');
  hint.append(element('summary', '需要一个提示'), element('p', item.hint));
  hint.addEventListener('toggle', () => { hintUsed ||= hint.open; });
  const submit = element('button', '提交答案', 'primary');
  form.append(field, hint, submit);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    run(async () => {
      submit.disabled = true;
      try {
        const result = await api(diagnosePath(session.id) + '/answer', {
          question: item.id, answer: new FormData(form).get('answer'), hint_used: hintUsed || hint.open,
        });
        session = result.session;
        renderQuiz(result.correction, item.audio);
      } finally { submit.disabled = false; }
    });
  });
  quiz.append(form);
}

function download(blob, name) {
  const url = URL.createObjectURL(blob);
  const link = element('a'); link.href = url; link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function reportCounts(report) {
  const values = Object.values(report.topics);
  return Object.fromEntries(states.map(state => [state, values.filter(value => state === value).length]));
}

async function downloadImage(report, names) {
  const qr = await api('/api/share-qr');
  const canvas = element('canvas'); canvas.width = 1080; canvas.height = 1530;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#e0f0f2'; ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#19252b'; ctx.font = 'bold 70px sans-serif'; ctx.fillText('Jenny 学习报告', 72, 145);
  ctx.font = '40px sans-serif';
  const scope = report.focus.length === 1 ? (names[report.focus[0]] || '单点测评') : `${report.focus.length} 个知识点`;
  ctx.fillText(scope, 72, 213, 930);
  ctx.fillText(`已作答 ${report.answered} 题 · ${new Date().toLocaleDateString('zh-CN')}`, 72, 270);
  const counts = reportCounts(report);
  states.forEach((state, index) => ctx.fillText(`${statusNames[state]}  ${counts[state]}`, 75, 340 + index * 76));
  ctx.fillText('建议学习顺序', 75, 735);
  report.learning_path.slice(0, 5).forEach((id, index) => ctx.fillText(names[id] || id, 85, 810 + index * 72, 920));
  const module = Math.floor(236 / (qr.width + 8));
  const x = 72;
  const y = 1240;
  const size = (qr.width + 8) * module;
  ctx.fillStyle = '#fff'; ctx.fillRect(x, y, size, size);
  ctx.fillStyle = '#000';
  qr.dark.forEach((dark, index) => {
    if (dark) ctx.fillRect(x + (index % qr.width + 4) * module, y + (Math.floor(index / qr.width) + 4) * module, module, module);
  });
  ctx.fillStyle = '#19252b'; ctx.fillText('扫码了解 Jenny', x + size + 24, y + size / 2, 680);
  canvas.toBlob((blob) => { if (blob) download(blob, 'jenny-学习报告.png'); });
}

function drawLearningPath(quiz, report, names, subjects) {
  const depths = new Map();
  const incoming = new Map();
  for (const link of report.path_links) {
    if (!incoming.has(link.unlocks)) incoming.set(link.unlocks, []);
    incoming.get(link.unlocks).push(link);
  }
  for (const id of report.learning_path) {
    const parents = incoming.get(id) || [];
    depths.set(id, parents.reduce((depth, edge) => Math.max(depth, (depths.get(edge.prerequisite) ?? 0) + 1), 0));
  }
  const preview = element('div', undefined, 'learning-path-graph');
  preview.setAttribute('aria-label', '先修学习路径图');
  quiz.append(preview);
  const nodes = report.learning_path.map(id => ({ id, title: names[id] || id, subject: subjects[id] }));
  drawDiagram(preview, nodes, report.path_links, depths, null, new Set(report.roots));
  const connections = crossSubjectConnections(nodes, report.path_links);
  if (connections) quiz.append(connections);
}

function showReport(quiz) {
  const { report, names, subjects = {} } = session;
  quiz.append(element('h2', '诊断报告'), element('p', `已作答 ${report.answered} 题`, 'meta'));
  const results = element('div', undefined, 'results');
  const counts = reportCounts(report);
  for (const state of states) {
    const section = element('section');
    section.append(element('h3', `${statusNames[state]} ${counts[state]}`));
    const list = element('ul');
    for (const [id, status] of Object.entries(report.topics)) if (state === status) list.append(element('li', names[id] || id));
    section.append(list);
    results.append(section);
  }
  quiz.append(results, element('h3', '已定位的先修缺口'), element('p', report.roots.map(id => names[id] || id).join('、') || '当前作答未能确认具体先修缺口。'));
  quiz.append(element('h3', '建议学习顺序'));
  if (report.learning_path.length) drawLearningPath(quiz, report, names, subjects);
  const path = element('ol', undefined, 'text-path');
  for (const id of report.learning_path) {
    const item = element('li'); item.append(button(names[id] || id, () => select(id))); path.append(item);
  }
  if (report.learning_path.length) {
    const textPath = document.createElement('details');
    textPath.append(element('summary', '文字版路径'), path);
    quiz.append(textPath);
  }
  if (!report.learning_path.length) quiz.append(element('p', '当前没有补学建议。'));
  const actions = element('div', undefined, 'actions');
  actions.append(button('导出 JSON', () => download(new Blob([JSON.stringify({ report, names, subjects }, null, 2)], { type: 'application/json' }), 'jenny-学习报告.json')),
    button('打印', () => window.print()), button('保存分享图', () => downloadImage(report, names)));
  quiz.append(actions);
}

async function showHistory() {
  switchView('history');
  const profile = byId('profile');
  profile.replaceChildren();
  if (learner) {
    const record = await api('/api/learners/' + encodeURIComponent(learner));
    remember(record);
    const label = element('label', '选择学习者');
    const selectProfile = element('select');
    for (const [id, name] of knownProfiles) {
      const option = element('option', name);
      option.value = id;
      option.selected = id === record.id;
      selectProfile.append(option);
    }
    selectProfile.addEventListener('change', () => run(async () => {
      learner = selectProfile.value;
      await showHistory();
    }));
    label.append(selectProfile);
    profile.append(label);
    for (const entry of record.diagnoses) {
      const row = element('div', undefined, 'record');
      row.append(element('p', `${entry.first_topic} · 已答 ${entry.answered} 题 · ${entry.updated_at} UTC`),
        button(entry.complete ? '查看报告' : '继续作答', async () => {
          session = await api(diagnosePath(entry.id));
          switchView('practice'); renderQuiz();
        }));
      profile.append(row);
    }
  } else {
    profile.append(element('p', '创建学习档案后，可以保存和继续诊断。'));
  }
  const newProfile = document.createElement('details');
  const name = element('input'); name.maxLength = 24; name.required = true;
  const label = element('label', '昵称'); label.append(name);
  const actions = element('div', undefined, 'actions');
  actions.append(label, button('创建档案', async () => {
    if (!name.reportValidity()) return;
    remember(await api('/api/learners', { nickname: name.value }));
    await showHistory();
  }, 'primary'));
  newProfile.append(element('summary', '添加学习者'), actions);
  profile.append(newProfile);
}

filters.addEventListener('submit', (event) => { event.preventDefault(); run(() => search()); });
for (const key of ['subject', 'band', 'grade', 'edition', 'volume']) filters.elements[key].addEventListener('change', () => run(loadFacets));
byId('more').addEventListener('click', () => run(() => search(true)));
byId('depth').addEventListener('change', () => run(loadGraph));
byId('zoom-out').addEventListener('click', () => setZoom(zoom - 0.15));
byId('zoom-in').addEventListener('click', () => setZoom(zoom + 0.15));
byId('fit').addEventListener('click', () => setZoom(graph.clientWidth / Number(graph.dataset.width)));
document.querySelector('[data-view=library]').addEventListener('click', () => switchView('library'));
document.querySelector('[data-view=practice]').addEventListener('click', () => showStart());
document.querySelector('[data-view=history]').addEventListener('click', () => run(showHistory));

async function openLinkedTopic() {
  const params = new URLSearchParams(location.hash.slice(1));
  const target = params.get('topic');
  if (target) await select(target, false, params.get('pick'));
}
window.addEventListener('hashchange', () => run(openLinkedTopic));

run(openLinkedTopic);
run(async () => {
  const stats = await api('/api/coverage');
  byId('metrics').textContent = `${Object.keys(stats.subjects).length} 个领域 · ${stats.topics} 个条目 · ${stats.diagnostic_questions} 道诊断题 · ${stats.cross_subject_links} 条跨学科关联`;
  for (const subject of Object.keys(stats.subjects)) filters.elements.subject.append(element('option', subject));
  for (let grade = 1; grade <= 12; grade++) {
    const option = element('option', `${grade} 年级`); option.value = String(grade);
    filters.elements.grade.append(option);
  }
  await Promise.all([search(), loadFacets()]);
});
