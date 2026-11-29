function clearFieldError(field) {
  const errorId = field.getAttribute('aria-describedby');
  if (!errorId?.endsWith('-error')) return;
  document.getElementById(errorId)?.remove();
  field.removeAttribute('aria-describedby');
  field.removeAttribute('aria-invalid');
}

function clearEditorErrors() {
  $('#editor-errors').hidden = true;
  $('#editor').querySelectorAll('[aria-invalid]').forEach(clearFieldError);
}

function validateDraft() {
  clearEditorErrors();
  const issues = [];
  if (!draft.title.trim()) issues.push(['quiz-title', 'Enter a quiz title.']);
  if (!draft.category.trim()) issues.push(['quiz-category', 'Enter a category.']);
  if (!draft.questions.length) issues.push(['add-question', 'Add at least one question.']);

  draft.questions.forEach((question, index) => {
    if (!question.text.trim()) issues.push(['text-' + index, 'Enter a question.']);
    if (question.type === 'multiple') {
      question.answers.forEach((answer, answerIndex) => {
        if (!answer.trim()) issues.push(['answer-' + index + '-' + answerIndex, 'Enter an answer.']);
      });
    }
    if (!Number.isInteger(question.correct) || question.correct < 0 || question.correct >= question.answers.length) {
      issues.push(['correct-' + index, 'Select the correct answer.']);
    }
  });

  if (!issues.length) return true;
  const summary = $('#editor-errors');
  summary.textContent = 'Resolve ' + issues.length + (issues.length === 1 ? ' issue' : ' issues') + ' before continuing.';
  summary.hidden = false;

  for (const [id, message] of issues) {
    const field = document.getElementById(id);
    const error = document.createElement('span');
    error.className = 'field-error';
    error.id = id + '-error';
    error.textContent = message;
    field.setAttribute('aria-invalid', 'true');
    field.setAttribute('aria-describedby', error.id);
    const anchor = field.closest('.answer-field') || field;
    anchor.insertAdjacentElement('afterend', error);
  }
  const first = document.getElementById(issues[0][0]);
  (first.querySelector('input') || first).focus();
  return false;
}
