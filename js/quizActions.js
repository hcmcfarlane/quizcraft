function duplicateQuiz(quiz) {
  let title = quiz.title + ' (copy)';
  let number = 2;
  while (quizzes.some(item => item.title === title)) title = quiz.title + ' (copy ' + number++ + ')';

  const copy = {
    ...quiz, id: newId(), title, favourite: false, updatedAt: new Date().toISOString(),
    questions: quiz.questions.map(question => ({ ...question, id: newId(), answers: [...question.answers] }))
  };
  if (!persistQuizzes([...quizzes, copy])) return;
  resetLibraryFilters();
  const card = [...document.querySelectorAll('.quiz-card')].find(item => item.dataset.id === copy.id);
  card?.querySelector('[data-action="edit"]').focus();
  notify('Quiz duplicated.');
}

async function deleteQuiz(quiz) {
  if (!await confirmAction('Delete quiz?', '“' + quiz.title + '” will be removed from your library. Completed attempts will stay in your history.', 'Delete quiz')) return;
  if (!persistQuizzes(quizzes.filter(item => item.id !== quiz.id))) return;
  renderLibrary();
  $('#quiz-search').focus({ preventScroll: true });
  notify('Quiz deleted.');
}
