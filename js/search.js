function initSearch() {
  const field = $('#quiz-search');
  field.addEventListener('input', () => {
    librarySearch = field.value.trim().toLocaleLowerCase();
    renderLibrary();
  });
}

function matchesSearch(quiz) {
  if (!librarySearch) return true;
  return [quiz.title, quiz.description].some(value => value.toLocaleLowerCase().includes(librarySearch));
}

function resetLibraryFilters() {
  $('#quiz-search').value = '';
  $('#category-filter').value = '';
  librarySearch = '';
  favouritesOnly = false;
  syncFavouriteFilter();
  renderLibrary();
}
