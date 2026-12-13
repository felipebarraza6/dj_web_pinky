const form = document.querySelector<HTMLFormElement>('[data-contact-form]');
if (form) {
  const status = form.querySelector<HTMLElement>('[data-form-status]');
  const dateInput = form.querySelector<HTMLInputElement>('[data-min-today]');
  if (dateInput) {
    const t = new Date();
    const pad = (n: number) => String(n).padStart(2, '0');
    dateInput.min = t.getFullYear() + '-' + pad(t.getMonth() + 1) + '-' + pad(t.getDate());
  }

  const say = (msg: string, error = false) => {
    if (!status) return;
    status.textContent = msg;
    status.classList.toggle('is-error', error);
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      say('Revisa los campos marcados.', true);
      return;
    }
    const data = new FormData(form);
    const get = (k: string) => String(data.get(k) ?? '').trim();
    const rawDate = get('date');
    const date = rawDate ? rawDate.split('-').reverse().join('-') : '';
    const lines = [
      'Nombre: ' + get('name'),
      'Teléfono: ' + get('phone'),
      get('email') && 'Correo: ' + get('email'),
      'Tipo de evento: ' + get('event'),
      date && 'Fecha tentativa: ' + date,
      get('message') && '\nMensaje:\n' + get('message'),
    ].filter(Boolean);
    const subject = 'Solicitud de cotización · ' + get('event') + ' · ' + get('name');
    const url =
      'mailto:' +
      (form.dataset.email ?? '') +
      '?subject=' +
      encodeURIComponent(subject) +
      '&body=' +
      encodeURIComponent(lines.join('\n'));
    form.dataset.mailto = url;
    say('Abriendo tu correo para enviar la solicitud…');
    window.location.href = url;
  });
}
