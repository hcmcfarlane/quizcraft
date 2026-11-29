function settingsMarkup() {
  const categories = [...new Set(quizzes.map(quiz => quiz.category))].sort();
  return `
    <div class="panel settings-panel">
      <h2>Quiz details</h2>
      <div class="settings-fields">
        <label class="field">Quiz title <span class="required" aria-hidden="true">*</span>
          <input id="quiz-title" required data-setting="title" placeholder="e.g. World capitals" value="${escapeHtml(draft.title)}">
        </label>
        <label class="field">Category <span class="required" aria-hidden="true">*</span>
          <input id="quiz-category" required data-setting="category" list="known-categories" placeholder="e.g. Geography" value="${escapeHtml(draft.category)}">
        </label>
        <datalist id="known-categories">${categories.map(category => `<option value="${escapeHtml(category)}"></option>`).join('')}</datalist>
        <label class="field description-field">Description <span class="optional">Optional</span>
          <textarea id="quiz-description" data-setting="description" rows="2" placeholder="What’s this quiz about?">${escapeHtml(draft.description)}</textarea>
        </label>
      </div>
      <fieldset class="shuffle-settings"><legend>Randomisation</legend>
        <label><input type="checkbox" data-setting="shuffleQuestions" ${draft.shuffleQuestions ? 'checked' : ''}> Shuffle questions</label>
        <label><input type="checkbox" data-setting="shuffleAnswers" ${draft.shuffleAnswers ? 'checked' : ''}> Shuffle answers</label>
      </fieldset>
    </div>`;
}

function updateQuizSetting(input) {
  const key = input.dataset.setting;
  draft[key] = input.type === 'checkbox' ? input.checked : input.value;
  if (key === 'title' || key === 'category') clearFieldError(input);
}
