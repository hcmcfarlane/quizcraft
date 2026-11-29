function initQuizcraft() {
  initTheme();
  loadData();
  initNavigation();
  initLibrary();
  bindPlayer();
  showScreen(location.hash === '#history' ? 'history' : 'library', false);
}

initQuizcraft();
