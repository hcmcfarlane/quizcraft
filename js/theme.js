function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const button = $('#theme-toggle');
  const dark = theme === 'dark';
  const label = dark ? 'Switch to light theme' : 'Switch to dark theme';
  button.textContent = dark ? '☀' : '☾';
  button.title = label;
  button.setAttribute('aria-label', label);
}

function initTheme() {
  let theme = 'light';
  try {
    if (localStorage.getItem('quizcraft.theme') === 'dark') theme = 'dark';
  } catch {}
  applyTheme(theme);
  $('#theme-toggle').addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    try {
      localStorage.setItem('quizcraft.theme', next);
    } catch {
      notify('Your theme preference could not be saved.', 'error');
    }
  });
}
