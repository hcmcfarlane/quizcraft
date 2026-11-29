function progressMarkup(current, total, answered) {
  return `<div class="progress-meta">
      <span>Question <strong>${current + 1}</strong> of ${total}</span>
      <span>${answered} answered</span>
    </div>
    <progress class="progress" value="${current + 1}" max="${total}" aria-label="Question progress"></progress>`;
}

function updateAnsweredCount() {
  const count = session.answers.filter(answer => answer !== null).length;
  $('#player .progress-meta span:last-child').textContent = count + ' answered';
}
