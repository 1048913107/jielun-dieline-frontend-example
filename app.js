/* UI behaviour only. All drawings and card content are illustrative, static examples. */
(() => {
  'use strict';

  const search = document.querySelector('#search');
  const filters = [...document.querySelectorAll('[data-filter]')];
  const cards = [...document.querySelectorAll('.card')];
  const resultCount = document.querySelector('#result-count');
  const emptyState = document.querySelector('#empty-state');
  let activeCategory = 'all';

  const normalise = (value) => value.trim().toLocaleLowerCase();

  function updateExamples() {
    const query = normalise(search.value);
    let visible = 0;

    for (const card of cards) {
      const categoryMatches = activeCategory === 'all' || card.dataset.category === activeCategory;
      const searchableText = normalise(`${card.textContent} ${card.dataset.keywords}`);
      const queryMatches = searchableText.includes(query);
      const show = categoryMatches && queryMatches;
      card.hidden = !show;
      if (show) visible += 1;
    }

    resultCount.textContent = `${visible} ${visible === 1 ? 'example' : 'examples'}`;
    emptyState.hidden = visible > 0;
  }

  search.addEventListener('input', updateExamples);

  for (const button of filters) {
    button.addEventListener('click', () => {
      activeCategory = button.dataset.filter;
      for (const candidate of filters) {
        const selected = candidate === button;
        candidate.setAttribute('aria-pressed', String(selected));
        candidate.classList.toggle('is-active', selected);
      }
      updateExamples();
    });
  }
})();
