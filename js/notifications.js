function notify(message, type = 'success') {
  const root = $('#toasts');
  const toast = document.createElement('div');
  toast.className = 'toast ' + type;
  const text = document.createElement('span');
  text.textContent = message;
  const close = document.createElement('button');
  close.type = 'button';
  close.textContent = '×';
  close.setAttribute('aria-label', 'Dismiss notification');
  toast.append(text, close);
  const timer = setTimeout(() => toast.remove(), 5000);
  close.addEventListener('click', () => {
    clearTimeout(timer);
    toast.remove();
  });
  root.append(toast);
  while (root.children.length > 3) root.firstElementChild.remove();
}
