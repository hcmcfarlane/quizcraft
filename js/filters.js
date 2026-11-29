function initFilters() {
  $('#category-filter').addEventListener('change', renderLibrary);
  $('#quiz-sort').addEventListener('change', renderLibrary);
}

function syncCategories() {
  const select = $('#category-filter');
  const selected = select.value;
  const categories = [...new Set(quizzes.map(quiz => quiz.category))].sort((a, b) => a.localeCompare(b));
  select.replaceChildren(new Option('All categories', ''));
  categories.forEach(category => select.add(new Option(category, category)));
  if (categories.includes(selected)) select.value = selected;
}

function visibleQuizzes() {
  const category = $('#category-filter').value;
  const sort = $('#quiz-sort').value;
  return quizzes.filter(quiz => {
    return matchesSearch(quiz) && (!category || quiz.category === category) && (!favouritesOnly || quiz.favourite);
  }).sort((a, b) => {
    if (sort === 'title') return a.title.localeCompare(b.title);
    if (sort === 'score') {
      const difference = (bestPercentage(b.id) ?? -1) - (bestPercentage(a.id) ?? -1);
      if (difference) return difference;
    }
    return b.updatedAt.localeCompare(a.updatedAt);
  });
}
