function emptyQuestion() {
  return { id: newId(), type: 'multiple', text: '', answers: ['', '', '', ''], correct: null, explanation: '' };
}

function questionMarkup(question, index) {
  return `
    <article class="panel question-editor" id="question-${index}" data-index="${index}">
      <div class="question-header">
        <h3><span>${String(index + 1).padStart(2, '0')}</span> Question ${index + 1}</h3>
        <div class="question-tools">
          <button type="button" class="button icon-button" data-question-action="up" aria-label="Move question ${index + 1} up" title="Move up" ${index === 0 ? 'disabled' : ''}>↑</button>
          <button type="button" class="button icon-button" data-question-action="down" aria-label="Move question ${index + 1} down" title="Move down" ${index === draft.questions.length - 1 ? 'disabled' : ''}>↓</button>
          <button type="button" class="button" data-question-action="duplicate" aria-label="Duplicate question ${index + 1}">Duplicate</button>
          <button type="button" class="button remove-button" data-question-action="remove" aria-label="Remove question ${index + 1}">Remove</button>
        </div>
      </div>
      <div class="question-fields">
        <label class="field">Question <span class="required" aria-hidden="true">*</span>
          <input id="text-${index}" required data-text value="${escapeHtml(question.text)}" placeholder="Enter a question">
        </label>
        <label class="field">Question type
          <select data-question-type>
            <option value="multiple" ${question.type === 'multiple' ? 'selected' : ''}>Multiple choice</option>
            <option value="boolean" ${question.type === 'boolean' ? 'selected' : ''}>True or false</option>
          </select>
        </label>
      </div>
      ${renderAnswerEditor(question, index)}
      <label class="field">Explanation <span class="optional">Optional</span>
        <textarea data-explanation rows="2" placeholder="Explain the answer for the results review">${escapeHtml(question.explanation)}</textarea>
      </label>
    </article>`;
}

function renderQuestions() {
  $('#questions-list').innerHTML = draft.questions.map(questionMarkup).join('') ||
    '<p class="panel empty-question-list">Add a question to start building your quiz.</p>';
  clearEditorErrors();
  $('#question-count').textContent = draft.questions.length;
}

function bindQuestionEditor() {
  const list = $('#questions-list');
  list.addEventListener('input', event => {
    const input = event.target;
    const row = input.closest('[data-index]');
    if (!row) return;
    const question = draft.questions[Number(row.dataset.index)];
    if (input.matches('[data-text]')) {
      question.text = input.value;
      clearFieldError(input);
    }
    if (input.matches('[data-explanation]')) question.explanation = input.value;
    if (input.matches('[data-answer], [data-correct]')) updateAnswer(input, question);
  });

  list.addEventListener('change', event => {
    if (!event.target.matches('[data-question-type]')) return;
    const index = Number(event.target.closest('[data-index]').dataset.index);
    const question = draft.questions[index];
    question.type = event.target.value;
    question.answers = question.type === 'boolean' ? [...trueFalseAnswers] : ['', '', '', ''];
    question.correct = null;
    renderQuestions();
    $('#question-' + index + ' [data-question-type]').focus();
  });

  list.addEventListener('click', async event => {
    const button = event.target.closest('[data-question-action]');
    if (!button) return;
    const index = Number(button.closest('[data-index]').dataset.index);
    switch (button.dataset.questionAction) {
      case 'up': moveQuestion(index, -1); break;
      case 'down': moveQuestion(index, 1); break;
      case 'duplicate': duplicateQuestion(index); break;
      case 'remove':
        if (await confirmAction('Remove this question?', 'Question ' + (index + 1) + ' will be removed from this draft.', 'Remove question')) {
          removeQuestion(index);
        }
        break;
    }
  });
  $('#add-question').addEventListener('click', () => {
    draft.questions.push(emptyQuestion());
    renderQuestions();
    $('#text-' + (draft.questions.length - 1)).focus();
  });
}
