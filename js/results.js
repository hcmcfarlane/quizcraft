function renderResults() {
  const { result, previousBest, preview, personalBest } = latestResult;
  const quiz = quizzes.find(item => item.id === result.quizId);
  $('#results').innerHTML = `
    <div class="results-wrap">
      <div class="screen-heading">
        <button type="button" class="back-button" id="results-back">${preview ? '← Back to editor' : '← Library'}</button>
        <p class="eyebrow">${preview ? 'PREVIEW RESULTS' : 'QUIZ COMPLETE'}</p>
        <h1>${escapeHtml(result.title)}<span>.</span></h1>
      </div>
      <div class="panel result-panel">
        <div class="score-block">
          <strong>${result.percentage}%</strong>
          <span>${result.correct} / ${result.total} correct</span>
          ${preview ? '' : `<span class="category ${personalBest ? 'science' : ''}">${personalBest ? '✦ New personal best' : 'Personal best unchanged'}</span>`}
        </div>
        <dl class="result-stats">
          <div><dt>Correct</dt><dd>${result.correct}</dd></div>
          <div><dt>Incorrect</dt><dd>${result.incorrect}</dd></div>
          <div><dt>Unanswered</dt><dd>${result.unanswered}</dd></div>
          <div><dt>Time taken</dt><dd>${formatDuration(result.seconds)}</dd></div>
          <div><dt>Previous best</dt><dd>${preview || previousBest === null ? '—' : previousBest + '%'}</dd></div>
        </dl>
      </div>
      <div class="result-actions">
        <button type="button" class="button" id="results-home">${preview ? 'Back to editor' : 'Back to library'}</button>
        ${preview || quiz ? '<button type="button" class="button primary" id="retry-quiz">↻ Retry quiz</button>' : ''}
      </div>
      ${reviewMarkup(result.review)}
    </div>`;

  function back() {
    if (preview) returnToDraft();
    else navigateTo('library');
  }
  $('#results-back').addEventListener('click', back);
  $('#results-home').addEventListener('click', back);
  $('#retry-quiz')?.addEventListener('click', () => {
    if (preview) previewDraft();
    else startQuiz(quiz);
  });
}
