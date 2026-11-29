var quizzes = [];
var attempts = [];
var currentScreen = 'library';
var draft = null;
var draftBaseline = '';
var session = null;
var latestResult = null;
var librarySearch = '';
var favouritesOnly = false;
var historyQuiz = '';

const $ = selector => document.querySelector(selector);
const trueFalseAnswers = ['True', 'False'];
const newId = () => globalThis.crypto?.randomUUID?.() || Date.now().toString(36) + Math.random().toString(36).slice(2);

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character]);
}

function formatDay(date) {
  return new Date(date).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });
}

