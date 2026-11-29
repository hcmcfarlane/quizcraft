function reviewMarkup(questions) {
  const labels = { correct: 'Correct', incorrect: 'Incorrect', unanswered: 'Unanswered' };
  return `<section aria-labelledby="review-title" class="review">
    <h2 id="review-title">Answer review</h2>
    ${questions.map((question, index) => `
      <article class="panel review-item">
        <div class="review-heading">
          <h3><span>${index + 1}.</span> ${escapeHtml(question.text)}</h3>
          <span class="status ${question.status}">${labels[question.status]}</span>
        </div>
        <dl>
          <div><dt>Your answer</dt><dd>${question.selected === null ? 'No answer selected' : escapeHtml(question.selected)}</dd></div>
          <div><dt>Correct answer</dt><dd>${escapeHtml(question.answer)}</dd></div>
        </dl>
        ${question.explanation ? `<p class="explanation">${escapeHtml(question.explanation)}</p>` : ''}
      </article>
    `).join('')}
  </section>`;
}
