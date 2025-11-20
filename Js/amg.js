
//evento hamburguesa //
console.log("carga correcta ");

document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.getElementById('nav-links');

  if (!toggle || !nav) return;

  const closeMenu = () => {
    toggle.classList.remove('is-open');
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
  };

  const openMenu = () => {
    toggle.classList.add('is-open');
    nav.classList.add('is-open');
    toggle.setAttribute('aria-expanded', 'true');
  };

  const toggleMenu = () => {
    const isOpen = toggle.classList.contains('is-open');
    isOpen ? closeMenu() : openMenu();
  };

  toggle.addEventListener('click', toggleMenu);

  // Cerrar con Esc
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu();
  });

  // Cerrar al hacer click fuera
  document.addEventListener('click', (e) => {
    const clickInside = e.target.closest('.nav-container');
    if (!clickInside) closeMenu();
  });

  // Reset en resize a desktop (evita quedar abierto/cerrado mal)
  const mq = window.matchMedia('(min-width: 769px)');
  const handleMQ = (ev) => {
    if (ev.matches) { // volvió a desktop
      nav.classList.remove('is-open');
      toggle.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    }
  };
  mq.addEventListener ? mq.addEventListener('change', handleMQ) : mq.addListener(handleMQ);
});




//evento servicio //

document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.svc__card');
    cards.forEach(btn => {
    const panel = btn.parentElement.querySelector('.svc__details');
    btn.addEventListener('click', () => {
        const open = btn.getAttribute('aria-expanded') === 'true';
        btn.setAttribute('aria-expanded', String(!open));
        if (panel) {
        if (open) {
            panel.setAttribute('hidden', '');
        } else {
            panel.removeAttribute('hidden');
        }
        }
    });
      // Cerrar con Esc cuando está abierto y enfocado
    btn.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') {
        btn.click();
    btn.focus();
        }
    });
    });
});
