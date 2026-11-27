const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#site-nav');
const mobile = matchMedia('(max-width: 900px)');

function menu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  nav.classList.toggle('menu-open', open);
}
if (toggle && nav) {
  document.documentElement.classList.add('js-nav');
  toggle.hidden = false;
  toggle.addEventListener('click', () => menu(toggle.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', event => {
    if (!event.target.closest('a')) return;
    menu(false);
    const id = event.target.closest('a').hash.slice(1);
    const section = document.getElementById(id);
    if (mobile.matches && section) {
      section.tabIndex = -1;
      section.focus({ preventScroll: true });
    }
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      menu(false);
      toggle.focus();
    }
  });
  document.addEventListener('click', event => {
    if (!event.target.closest('.masthead')) menu(false);
  });
  document.addEventListener('focusin', event => {
    if (!event.target.closest('.masthead')) menu(false);
  });
  mobile.addEventListener('change', () => menu(false));
}

const trigger = document.querySelector('#portrait-trigger');
const dialog = document.querySelector('#portrait-dialog');
if (trigger && typeof dialog?.showModal === 'function') {
  trigger.setAttribute('aria-haspopup', 'dialog');
  trigger.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const image = dialog.querySelector('img');
    if (!image.hasAttribute('src')) image.src = image.dataset.src;
    dialog.showModal();
    dialog.querySelector('button').focus();
  });
  dialog.querySelector('button').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const b = dialog.getBoundingClientRect();
    if (event.clientX < b.left || event.clientX > b.right || event.clientY < b.top || event.clientY > b.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => trigger.focus({ preventScroll: true }));
}

// Load the interactive illustration after the readable first frame.
if (document.querySelector('.hero-visual')) {
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  const schedule = () => {
    if (preference.matches) return;
    const load = () => import('./scene.js').catch(() => {});
    if ('requestIdleCallback' in window) requestIdleCallback(load, { timeout: 1600 });
    else setTimeout(load, 120);
    preference.removeEventListener('change', schedule);
  };
  preference.addEventListener('change', schedule);
  schedule();
}

// Browsers differ on printing the body of a closed disclosure.
let closedDetails = [];
addEventListener('beforeprint', () => {
  closedDetails = [...document.querySelectorAll('details:not([open])')];
  closedDetails.forEach(detail => { detail.open = true; });
});
addEventListener('afterprint', () => {
  closedDetails.forEach(detail => { detail.open = false; });
  closedDetails = [];
});
