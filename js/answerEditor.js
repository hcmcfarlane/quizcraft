function renderAnswerEditor(question, index) {
  const isMultiple = question.type === 'multiple';
  return `
    <fieldset class="answer-editor" id="correct-${index}">
      <legend>Answers <span class="optional">Select the correct answer</span></legend>
      ${question.answers.map((answer, answerIndex) => `
        <div class="answer-edit-row">
          <label class="correct-radio">
            <input type="radio" id="correct-${index}-${answerIndex}" name="correct-${index}" data-correct="${answerIndex}"
              aria-label="${isMultiple ? 'Mark answer ' + (answerIndex + 1) + ' correct' : escapeHtml(answer) + ' is correct'}"
              ${question.correct === answerIndex ? 'checked' : ''}>
          </label>
          ${isMultiple
            ? `<label class="answer-field"><span>${String.fromCharCode(65 + answerIndex)}</span>
                <input required id="answer-${index}-${answerIndex}" data-answer="${answerIndex}" aria-label="Answer ${answerIndex + 1}"
                  placeholder="Answer ${answerIndex + 1}" value="${escapeHtml(answer)}">
              </label>`
            : `<label class="bool-answer" for="correct-${index}-${answerIndex}">${escapeHtml(answer)}</label>`}
        </div>`).join('')}
    </fieldset>`;
}

function updateAnswer(input, question) {
  if (input.matches('[data-correct]')) {
    question.correct = Number(input.dataset.correct);
    clearFieldError(input.closest('fieldset'));
  } else {
    question.answers[Number(input.dataset.answer)] = input.value;
    clearFieldError(input);
  }
}
