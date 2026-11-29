function showScreen(next, focus = true) {
  currentScreen = next;
  for (const section of $('#main').children) section.hidden = section.id !== next;
  for (const link of document.querySelectorAll('nav [data-screen]')) {
    if (link.dataset.screen === next) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  const hash = next === 'history' ? '#history' : '#library';
  if (location.hash !== hash) history.replaceState(null, '', hash);
  if (next === 'library') renderLibrary();
  if (next === 'history') renderHistory();
  if (focus) {
    window.scrollTo(0, 0);
    $('#main').focus({ preventScroll: true });
  }
}

async function navigateTo(destination) {
  if (currentScreen === destination) return;
  if (currentScreen === 'editor' || session?.preview || (currentScreen === 'results' && latestResult?.preview)) {
    if (!await mayDiscardDraft()) return;
    draft = null;
  } else if (currentScreen === 'player' && session) {
    if (!await confirmAction('Abandon this quiz?', 'Your answers for this attempt will be lost.', 'Abandon quiz')) return;
  }
  session = null;
  latestResult = null;
  showScreen(destination);
}

function initNavigation() {
  document.querySelector('.topbar').addEventListener('click', event => {
    const link = event.target.closest('[data-screen]');
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    navigateTo(link.dataset.screen);
  });
  window.addEventListener('hashchange', async () => {
    const destination = location.hash === '#history' ? 'history' : 'library';
    await navigateTo(destination);
    const hash = currentScreen === 'history' ? '#history' : '#library';
    if (location.hash !== hash) history.replaceState(null, '', hash);
  });
  window.addEventListener('beforeunload', event => {
    if (!draftIsDirty() && !(currentScreen === 'player' && session && !session.preview)) return;
    event.preventDefault();
    event.returnValue = true;
  });
}
