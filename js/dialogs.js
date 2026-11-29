function confirmAction(title, message, action, isDanger = true) {
  const dialog = $('#confirmation');
  if (dialog.open) return Promise.resolve(false);

  $('#dialog-title').textContent = title;
  $('#dialog-copy').textContent = message;
  const button = $('#dialog-confirm');
  button.textContent = action;
  button.className = isDanger ? 'button danger' : 'button primary';
  dialog.returnValue = 'cancel';

  return new Promise(resolve => {
    const form = dialog.querySelector('form');
    const finish = value => {
      form.removeEventListener('submit', submit);
      dialog.removeEventListener('cancel', cancel);
      dialog.close(value);
      resolve(value === 'confirm');
    };
    const submit = event => {
      event.preventDefault();
      finish(event.submitter?.value || 'cancel');
    };
    const cancel = event => {
      event.preventDefault();
      finish('cancel');
    };
    form.addEventListener('submit', submit);
    dialog.addEventListener('cancel', cancel);
    dialog.showModal();
  });
}
