// High school labels on junior books must not unlock senior biology practice.
'use strict';
const assert = require('node:assert/strict');
const exercise = require('./check_r800_ui.js');

let juniorCitations = 0, matchingJuniorLinks = 0, otherSubject = 0;
function excluded(entry, junior) {
  if (entry.name === '人教版（高中选修跨册阅读）') {
    assert.match(entry.volume, /^[七八]年级[上下]册$/);
    assert.equal(entry.grade, 12);
    juniorCitations++;
    if (junior[entry.reference]) matchingJuniorLinks++;
  } else {
    assert.equal(entry.name, '人教A版数学（生物统计拓展）');
    otherSubject++;
  }
}

exercise({ 生物: 773 }, [
  // Paired, reading, outside, aliases, shortcuts, unmatched, mixed grades,
  // four questions, later main grade, unnumbered, picker choices per grade.
  ['生物', 'biology', [918, 274, 394, 32, 340, 2, 29, 0, 13, 0, 309, 563, 14], excluded],
]).then(() => {
  assert.deepEqual([juniorCitations, matchingJuniorLinks, otherSubject], [12, 7, 2]);
}).catch(error => { console.error(error); process.exitCode = 1; });
