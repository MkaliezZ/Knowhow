// Included in the offline reader's closure. Apply all filters to the same row.
const method = byId('method'), year = byId('year');
for (const value of new Set(rows.map(r => r.method))) method.add(new Option(value, value));
const inYear = (value, n) => Array.isArray(value) ? value[0] <= n && n <= value[1] : value === n;
for (let n = 1; n <= 12; n++) {
  if (rows.some(r => sides.some(side => inYear(r[side].grade, n)))) year.add(new Option(grade(n), n));
}
function fits(row) {
  return (!method.value || row.method === method.value) &&
    (!year.value || sides.some(side => inYear(row[side].grade, Number(year.value))));
}
function resetFilters() {
  subject.value = search.value = method.value = year.value = '';
}
for (const select of [method, year]) select.addEventListener('change', () => filter(current));

function addGuide(header, row) {
  const box = node('div', '', 'find-source');
  box.append(node('b', row.method), node('span', row.tip));
  if (row.activity) {
    const extra = node('details', '', 'activity');
    extra.append(node('summary', row.activity.task));
    for (const [name, url] of row.activity.links) extra.append(link(name, url));
    if (teacher) extra.append(node('p', row.activity.guide, 'activity-guide'));
    box.append(extra);
  }
  header.append(box);
}
