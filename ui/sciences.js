// Preserve the original examples and all earlier grade corrections.
function mountScienceConcepts(extra, core, hosted, supplement, grades, audit) {
  const extended = {
    ...grades,
    cards:grades.cards.concat(extra.cards),
    links:grades.links.concat(extra.links),
    lessons:{...grades.lessons, ...extra.lessons}
  };
  mountReviewedConcepts(core, hosted, supplement, extended, audit);
  const link = document.createElement('a');
  link.href = 'science-index.html';
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.textContent = '理化生课标索引';
  document.querySelector('#concepts .concept-head').append(link);
}
