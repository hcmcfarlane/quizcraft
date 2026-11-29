function syncFavouriteFilter() {
  const button = $('#favourite-filter');
  button.setAttribute('aria-pressed', String(favouritesOnly));
  button.querySelector('span').textContent = favouritesOnly ? '★' : '☆';
}

function initFavourites() {
  $('#favourite-filter').addEventListener('click', () => {
    favouritesOnly = !favouritesOnly;
    syncFavouriteFilter();
    renderLibrary();
  });
}

function toggleFavourite(quiz, button) {
  const next = { ...quiz, favourite: !quiz.favourite };
  if (!persistQuizzes(quizzes.map(item => item.id === quiz.id ? next : item))) return;
  if (favouritesOnly && !next.favourite) {
    renderLibrary();
    $('#favourite-filter').focus();
  } else {
    const label = (next.favourite ? 'Remove from favourites: ' : 'Add to favourites: ') + quiz.title;
    button.setAttribute('aria-pressed', String(next.favourite));
    button.setAttribute('aria-label', label);
    button.title = label;
    button.textContent = next.favourite ? '★' : '☆';
  }
  notify(next.favourite ? 'Added to favourites.' : 'Removed from favourites.');
}
