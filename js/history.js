function renderHistory() {
  const root = $('#history');
  const titles = new Map();
  attempts.forEach(attempt => {
    if (!titles.has(attempt.quizId)) titles.set(attempt.quizId, attempt.title);
  });
  if (!titles.has(historyQuiz)) historyQuiz = '';

  root.innerHTML = `
    <div class="screen-heading history-heading">
      <p class="eyebrow"><span aria-hidden="true">◷</span> YOUR ACTIVITY</p>
      <h1>Attempt history<span>.</span></h1>
      <p>See the scores and times from your completed quizzes.</p>
    </div>
    <div class="history-toolbar">
      <label class="select-box"><span class="sr-only">Filter history by quiz</span>
        <select id="history-filter"><option value="">All quizzes</option>
          ${[...titles.entries()].sort((a, b) => a[1].localeCompare(b[1])).map(([id, title]) => `
            <option value="${escapeHtml(id)}" ${id === historyQuiz ? 'selected' : ''}>${escapeHtml(title)}</option>`).join('')}
        </select>
      </label>
      <button type="button" id="clear-history" class="button remove-button" ${attempts.length ? '' : 'disabled'}>Clear history</button>
    </div>
    <div id="history-entries"></div>`;
  $('#history-filter').addEventListener('change', event => {
    historyQuiz = event.target.value;
    renderHistoryEntries();
  });
  $('#clear-history').addEventListener('click', clearHistory);
  renderHistoryEntries();
}

function renderHistoryEntries() {
  const rows = attempts.filter(attempt => !historyQuiz || attempt.quizId === historyQuiz);
  $('#history-entries').innerHTML = rows.length ? `
    <div class="history-table-wrap"><table class="history-table">
      <thead><tr><th scope="col">Quiz</th><th scope="col">Date completed</th><th scope="col">Score</th><th scope="col">Percentage</th><th scope="col">Time taken</th></tr></thead>
      <tbody>${rows.map(attempt => `<tr>
        <th scope="row">${escapeHtml(attempt.title)}</th>
        <td><time datetime="${escapeHtml(attempt.completedAt)}">${formatDay(attempt.completedAt)}</time></td>
        <td>${attempt.correct} / ${attempt.total}</td>
        <td><span class="category science">${attempt.percentage}%</span></td>
        <td>${formatDuration(attempt.seconds)}</td>
      </tr>`).join('')}</tbody>
    </table></div>` : `
    <div class="empty-state"><span class="empty-symbol" aria-hidden="true">◷</span>
      <h2>No attempts yet</h2><p>Finish a quiz to see your result here.</p>
      <button type="button" class="button primary" onclick="navigateTo('library')">Go to library</button>
    </div>`;
}

async function clearHistory() {
  if (!await confirmAction('Clear attempt history?', 'All completed attempts and personal bests will be removed.', 'Clear history')) return;
  if (!persistAttempts([])) return;
  historyQuiz = '';
  renderHistory();
  $('#history-filter').focus();
  notify('Attempt history cleared.');
}
