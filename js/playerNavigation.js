function bindPlayer() {
  const player = $('#player');
  player.addEventListener('change', event => {
    if (!event.target.matches('input[name="play-answer"]')) return;
    session.answers[session.index] = Number(event.target.value);
    updateAnsweredCount();
  });
  player.addEventListener('click', event => {
    const button = event.target.closest('[data-player-action]');
    if (!button) return;
    switch (button.dataset.playerAction) {
      case 'exit':
        if (session.preview) returnToDraft();
        else navigateTo('library');
        break;
      case 'prev': changeQuestion(-1); break;
      case 'next': changeQuestion(1); break;
      case 'finish': finishQuiz(); break;
    }
  });
}

function changeQuestion(offset) {
  const next = session.index + offset;
  if (next < 0 || next >= session.questions.length) return;
  session.index = next;
  renderPlayer();
  $('#current-question').focus();
}

async function finishQuiz() {
  const pending = session;
  const unanswered = pending.answers.filter(answer => answer === null).length;
  if (unanswered && !await confirmAction('Finish with unanswered questions?',
    unanswered + (unanswered === 1 ? ' question is' : ' questions are') + ' unanswered. You can go back and answer them or submit now.',
    'Submit quiz', false)) return;
  if (session !== pending || currentScreen !== 'player') return;
  const previousBest = bestPercentage(pending.quizId);
  const result = scoreSession(pending);
  if (!pending.preview && !persistAttempts([result, ...attempts])) return;

  latestResult = {
    result, previousBest, preview: pending.preview,
    personalBest: previousBest === null || result.percentage > previousBest
  };
  session = null;
  renderResults();
  showScreen('results');
}
