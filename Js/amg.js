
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

//Formulario de Whatsapp 


  document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault(); 

    const nombre   = document.getElementById("nombre").value.trim();
    const email    = document.getElementById("email").value.trim();
    const telefono = document.getElementById("telefono").value.trim();
    const vehiculo = document.getElementById("vehiculo").value.trim();
    const servicioSelect = document.getElementById("servicio");
    const servicioTexto  = servicioSelect.options[servicioSelect.selectedIndex].text;
    const mensaje = document.getElementById("mensaje").value.trim();

  
    const numeroWhatsApp = "5493865436422"; 

    const texto = 
      "📌 Nueva consulta desde la web Radiadores AMG:%0A%0A" +
      "👤 Nombre: "   + nombre   + "%0A" +
      "📧 Email: "    + (email || "No informado") + "%0A" +
      "📞 Teléfono: " + telefono + "%0A" +
      "🚗 Vehículo: " + (vehiculo || "No informado") + "%0A" +
      "🛠 Servicio: " + servicioTexto + "%0A%0A" +
      "💬 Mensaje:%0A" + (mensaje || "Sin mensaje adicional");

    const url = "https://wa.me/" + numeroWhatsApp + "?text=" + texto;

    window.open(url, "_blank");
  });

