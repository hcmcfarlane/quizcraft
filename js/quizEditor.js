function draftIsDirty() {
  return !!draft && JSON.stringify(draft) !== draftBaseline;
}

async function mayDiscardDraft() {
  return !draftIsDirty() || await confirmAction('Discard unsaved changes?', 'Changes to this quiz will be lost.', 'Discard changes');
}

function openEditor(quiz) {
  draft = quiz ? structuredClone(quiz) : {
    id: newId(), title: '', description: '', category: '', favourite: false,
    shuffleQuestions: false, shuffleAnswers: false, questions: [emptyQuestion()]
  };
  draftBaseline = JSON.stringify(draft);
  renderEditor();
  showScreen('editor');
}

function renderEditor() {
  $('#editor').innerHTML = `
    <div class="screen-heading">
      <button type="button" class="back-button" onclick="navigateTo('library')">← Library</button>
      <h1>${draft.updatedAt ? 'Edit quiz' : 'New quiz'}<span>.</span></h1>
    </div>
    <form id="editor-form" novalidate>
      <div id="editor-errors" class="error-banner" role="alert" hidden></div>
      ${settingsMarkup()}
      <div class="questions-heading"><h2>Questions <span id="question-count"></span></h2>
        <button type="button" id="add-question" class="button">＋ Add question</button>
      </div>
      <div id="questions-list"></div>
      <div class="form-actions">
        <button type="button" class="button" onclick="navigateTo('library')">Cancel</button>
        <button type="button" class="button" id="preview-button">▷ Preview</button>
        <button type="submit" class="button primary">Save quiz</button>
      </div>
    </form>`;

  renderQuestions();
  bindQuestionEditor();
  const form = $('#editor-form');
  form.addEventListener('input', event => {
    if (event.target.matches('[data-setting]')) updateQuizSetting(event.target);
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!validateDraft()) return;
    const saved = cleanDraft();
    saved.updatedAt = new Date().toISOString();
    const existing = quizzes.some(quiz => quiz.id === saved.id);
    const next = existing ? quizzes.map(quiz => quiz.id === saved.id ? saved : quiz) : [...quizzes, saved];
    if (!persistQuizzes(next)) return;
    draft = null;
    if (!existing) resetLibraryFilters();
    showScreen('library');
    notify(existing ? 'Changes saved.' : 'Quiz created.');
  });
  $('#preview-button').addEventListener('click', previewDraft);
}

function cleanDraft() {
  return {
    ...draft, title: draft.title.trim(), description: draft.description.trim(), category: draft.category.trim(),
    questions: draft.questions.map(question => ({
      ...question, text: question.text.trim(), explanation: question.explanation.trim(),
      answers: question.answers.map(answer => answer.trim())
    }))
  };
}
