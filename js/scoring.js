function scoreSession(active) {
  let correct = 0;
  let incorrect = 0;
  let unanswered = 0;
  const review = active.questions.map((question, index) => {
    const answer = active.answers[index];
    let status;
    if (answer === null) {
      status = 'unanswered';
      unanswered++;
    } else if (answer === question.correct) {
      status = 'correct';
      correct++;
    } else {
      status = 'incorrect';
      incorrect++;
    }
    return {
      text: question.text, selected: answer === null ? null : question.answers[answer],
      answer: question.answers[question.correct], explanation: question.explanation, status
    };
  });
  const total = active.questions.length;
  return {
    id: newId(), quizId: active.quizId, title: active.title, correct, incorrect, unanswered, total,
    percentage: Math.round(correct / total * 100), review,
    completedAt: new Date().toISOString(), seconds: Math.max(0, Math.floor((Date.now() - active.startedAt) / 1000))
  };
}

function bestPercentage(quizId) {
  let best = null;
  for (const attempt of attempts) {
    if (attempt.quizId === quizId && (best === null || attempt.percentage > best)) best = attempt.percentage;
  }
  return best;
}

function formatDuration(seconds) {
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const parts = [];
  if (hours) parts.push(hours + 'h');
  if (minutes) parts.push(minutes % 60 + 'm');
  parts.push(seconds % 60 + 's');
  return parts.join(' ');
}
