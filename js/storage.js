const quizKey = 'quizcraft.quizzes';
const attemptKey = 'quizcraft.attempts';

function loadData() {
  try {
    const stored = localStorage.getItem(quizKey);
    quizzes = stored === null ? seedQuizzes() : JSON.parse(stored);
    attempts = JSON.parse(localStorage.getItem(attemptKey) || '[]');
    if (stored === null) persistQuizzes(quizzes);
  } catch {
    notify('Saved data could not be read. Check your browser storage.', 'error');
  }
}

function seedQuizzes() {
  const now = Date.now();
  return examples.map((quiz, index) => ({
    ...quiz,
    updatedAt: new Date(now - index * 86400000).toISOString(),
    favourite: false,
    shuffleQuestions: false,
    shuffleAnswers: false,
    questions: quiz.questions.map(([text, answers, correct, explanation = '']) => ({
      id: newId(), text, type: answers ? 'multiple' : 'boolean',
      answers: answers || [...trueFalseAnswers], correct, explanation
    }))
  }));
}

function persistQuizzes(next) {
  try {
    localStorage.setItem(quizKey, JSON.stringify(next));
    quizzes = next;
    return true;
  } catch {
    notify('Changes could not be saved. Check your browser storage.', 'error');
    return false;
  }
}

function persistAttempts(next) {
  try {
    localStorage.setItem(attemptKey, JSON.stringify(next));
    attempts = next;
    return true;
  } catch {
    notify('Attempt history could not be saved. Check your browser storage.', 'error');
    return false;
  }
}
