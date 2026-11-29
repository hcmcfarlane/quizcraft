function shuffled(items) {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index--) {
    const other = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[other]] = [copy[other], copy[index]];
  }
  return copy;
}

function startQuiz(quiz, preview = false) {
  const questionOrder = quiz.shuffleQuestions ? shuffled(quiz.questions) : quiz.questions;
  const questions = questionOrder.map(question => {
    const options = question.answers.map((text, index) => ({ text, index }));
    return { ...question, options: quiz.shuffleAnswers ? shuffled(options) : options };
  });
  session = {
    quizId: quiz.id, title: quiz.title, questions, preview,
    index: 0, answers: Array(questions.length).fill(null), startedAt: Date.now()
  };
  renderPlayer();
  showScreen('player');
}

function renderPlayer() {
  const { index, questions, answers, preview, title } = session;
  const question = questions[index];
  const last = index === questions.length - 1;
  $('#player').innerHTML = `
    <div class="play-wrap">
      <div class="play-top">
        <button class="back-button" type="button" data-player-action="exit">${preview ? '← Back to editor' : '← Abandon quiz'}</button>
        ${preview ? '<span class="category science">Preview</span>' : ''}
      </div>
      <div class="play-banner">
        <h1>${escapeHtml(title)}</h1>
        ${progressMarkup(index, questions.length, answers.filter(answer => answer !== null).length)}
      </div>
      <div class="play-question panel">
        <p class="eyebrow">${question.type === 'boolean' ? 'TRUE OR FALSE' : 'MULTIPLE CHOICE'}</p>
        <h2 id="current-question" tabindex="-1">${escapeHtml(question.text)}</h2>
        <fieldset class="play-options">
          <legend class="sr-only">Choose an answer</legend>
          ${question.options.map((option, position) => `
            <label class="play-option">
              <input type="radio" name="play-answer" value="${option.index}" ${answers[index] === option.index ? 'checked' : ''}>
              <span class="option-letter" aria-hidden="true">${String.fromCharCode(65 + position)}</span>
              <span class="option-text">${escapeHtml(option.text)}</span>
              <span class="option-check" aria-hidden="true">✓</span>
            </label>`).join('')}
        </fieldset>
      </div>
      <div class="player-actions">
        <button class="button" type="button" data-player-action="prev" ${index === 0 ? 'disabled' : ''}>← Previous</button>
        <div>
          ${last ? '' : '<button class="button" type="button" data-player-action="finish">Finish quiz</button>'}
          ${last
            ? '<button class="button primary" type="button" data-player-action="finish">Finish quiz</button>'
            : '<button class="button primary" type="button" data-player-action="next">Next →</button>'}
        </div>
      </div>
    </div>`;
}
