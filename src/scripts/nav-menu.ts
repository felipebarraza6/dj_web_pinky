const root = document.documentElement;
const toggle = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
const menu = document.querySelector<HTMLElement>('[data-menu]');

if (toggle && menu) {
  const setOpen = (open: boolean, restoreFocus = false) => {
    menu.classList.toggle('is-open', open);
    menu.toggleAttribute('inert', !open);
    root.classList.toggle('menu-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    window.dispatchEvent(new CustomEvent('nav:menu', { detail: { open } }));
    if (open) {
      menu.querySelector<HTMLElement>('.menu__link')?.focus({ preventScroll: true });
    } else if (restoreFocus) {
      toggle.focus({ preventScroll: true });
    }
  };

  const isOpen = () => menu.classList.contains('is-open');

  toggle.addEventListener('click', () => setOpen(!isOpen()));

  // Tap en un enlace, en el fondo o en el CTA: cierra (el scroll lo resuelve journey.ts)
  const closers = [...menu.querySelectorAll('[data-menu-close]'), document.querySelector('.nav__brand')];
  closers.forEach((el) => {
    if (!el) return;
    el.addEventListener('click', () => {
      if (isOpen()) setOpen(false);
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isOpen()) {
      e.preventDefault();
      setOpen(false, true);
    }
    // Trampa de foco simple dentro del menú abierto
    if (e.key === 'Tab' && isOpen()) {
      const items = [toggle, ...menu.querySelectorAll<HTMLElement>('a[href]')];
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  // Al pasar a escritorio, cierra el panel
  window.matchMedia('(min-width: 900px)').addEventListener('change', (e) => {
    if (e.matches && isOpen()) setOpen(false);
  });
}
