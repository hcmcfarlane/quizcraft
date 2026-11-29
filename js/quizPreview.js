function previewDraft() {
  if (!validateDraft()) return;
  startQuiz(cleanDraft(), true);
}

function returnToDraft() {
  session = null;
  latestResult = null;
  showScreen('editor');
  $('#preview-button').focus();
}
