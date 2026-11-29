function initLibrary() {
  initSearch();
  initFilters();
  initFavourites();
  initCards();
}

function renderLibrary() {
  syncCategories();
  const items = visibleQuizzes();
  const grid = $('#quiz-grid');
  $('#library-count').textContent = items.length + (items.length === 1 ? ' quiz' : ' quizzes');
  if (items.length) {
    grid.innerHTML = items.map(quizCard).join('');
    return;
  }

  const hasQuizzes = quizzes.length > 0;
  grid.innerHTML = `
    <div class="empty-state">
      <span class="empty-symbol" aria-hidden="true">${hasQuizzes ? '⌕' : '✦'}</span>
      <h3>${hasQuizzes ? 'No matching quizzes' : 'Your library is empty'}</h3>
      <p>${hasQuizzes ? 'Try another search or clear your filters.' : 'Create your first quiz to get started.'}</p>
      ${hasQuizzes
        ? '<button type="button" class="button" onclick="resetLibraryFilters()">Clear filters</button>'
        : '<button type="button" class="button primary" onclick="openEditor()">＋ New quiz</button>'}
    </div>`;
}
