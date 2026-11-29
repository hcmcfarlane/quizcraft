function moveQuestion(index, offset) {
  const target = index + offset;
  if (target < 0 || target >= draft.questions.length) return;
  [draft.questions[index], draft.questions[target]] = [draft.questions[target], draft.questions[index]];
  renderQuestions();
  const row = $('#question-' + target);
  const sameDirection = row.querySelector('[data-question-action="' + (offset < 0 ? 'up' : 'down') + '"]');
  const focusTarget = sameDirection.disabled ? row.querySelector('[data-text]') : sameDirection;
  focusTarget.focus();
}

function duplicateQuestion(index) {
  const original = draft.questions[index];
  draft.questions.splice(index + 1, 0, { ...original, id: newId(), answers: [...original.answers] });
  renderQuestions();
  $('#text-' + (index + 1)).focus();
}

function removeQuestion(index) {
  draft.questions.splice(index, 1);
  renderQuestions();
  const nearby = $('#text-' + Math.min(index, draft.questions.length - 1));
  (nearby || $('#add-question')).focus();
}
