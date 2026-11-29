function categoryStyle(category) {
  if (category.toLowerCase() === 'science') return ['science', '✦'];
  if (category.toLowerCase() === 'geography') return ['geography', '◎'];
  if (category.toLowerCase() === 'general knowledge') return ['trivia', '◇'];
  const icons = [['science', '✦'], ['geography', '◎'], ['trivia', '◇']];
  const sum = [...category].reduce((total, character) => total + character.codePointAt(0), 0);
  return icons[sum % icons.length];
}

function quizCard(quiz) {
  const [style, symbol] = categoryStyle(quiz.category);
  const best = bestPercentage(quiz.id);
  const favouriteLabel = (quiz.favourite ? 'Remove from favourites: ' : 'Add to favourites: ') + quiz.title;
  return `
    <article class="quiz-card" data-id="${escapeHtml(quiz.id)}">
      <div class="card-top ${style}">
        <div class="card-symbol" aria-hidden="true">${symbol}</div>
        <button type="button" class="card-star" data-action="favourite" aria-pressed="${quiz.favourite}"
          aria-label="${escapeHtml(favouriteLabel)}" title="${escapeHtml(favouriteLabel)}">${quiz.favourite ? '★' : '☆'}</button>
      </div>
      <div class="card-body">
        <span class="category ${style}">${escapeHtml(quiz.category)}</span>
        <h3>${escapeHtml(quiz.title)}</h3>
        <p class="card-description">${escapeHtml(quiz.description)}</p>
        <div class="card-meta">
          <span><span aria-hidden="true">▤</span> ${quiz.questions.length} ${quiz.questions.length === 1 ? 'question' : 'questions'}</span>
          <span><span aria-hidden="true">◷</span> <time datetime="${escapeHtml(quiz.updatedAt)}" title="Last modified">${formatDay(quiz.updatedAt)}</time></span>
          ${best === null ? '' : `<span class="best">Best ${best}%</span>`}
        </div>
      </div>
      <div class="card-actions">
        <button type="button" class="button play-button" data-action="play"><span aria-hidden="true">▷</span> Play quiz</button>
        <button type="button" class="button edit-button" data-action="edit"><span aria-hidden="true">✎</span> Edit</button>
        <button type="button" class="button more-button" data-action="more" aria-expanded="false" aria-label="More actions for ${escapeHtml(quiz.title)}">···</button>
        <div class="card-menu" hidden>
          <button type="button" data-action="duplicate">Duplicate</button>
          <button type="button" data-action="delete">Delete</button>
        </div>
      </div>
    </article>`;
}

function closeCardMenus() {
  document.querySelectorAll('.card-menu:not([hidden])').forEach(menu => {
    menu.hidden = true;
    menu.previousElementSibling.setAttribute('aria-expanded', 'false');
  });
}

function initCards() {
  const grid = $('#quiz-grid');
  grid.addEventListener('click', event => {
    const button = event.target.closest('button[data-action]');
    if (!button) return;
    const card = button.closest('.quiz-card');
    const quiz = quizzes.find(item => item.id === card.dataset.id);
    if (!quiz) return;

    const action = button.dataset.action;
    const wasOpen = button.getAttribute('aria-expanded') === 'true';
    closeCardMenus();
    if (action === 'more') {
      button.nextElementSibling.hidden = wasOpen;
      button.setAttribute('aria-expanded', String(!wasOpen));
      return;
    }

    if (action === 'play') startQuiz(quiz);
    if (action === 'edit') openEditor(quiz);
    if (action === 'favourite') toggleFavourite(quiz, button);
    if (action === 'duplicate') duplicateQuiz(quiz);
    if (action === 'delete') {
      card.querySelector('.more-button').focus();
      deleteQuiz(quiz);
    }
  });
  document.addEventListener('click', event => {
    if (!event.target.closest('.card-actions')) closeCardMenus();
  });
  grid.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    const menu = event.target.closest('.card-actions')?.querySelector('.card-menu:not([hidden])');
    if (!menu) return;
    closeCardMenus();
    menu.previousElementSibling.focus();
  });
}
