/* =========================================================
   PulsoRed — Front-End estático
   IMPORTANTE: este script NO se conecta a ninguna API.
   Toda la "actividad en vivo" es simulada en el navegador
   con datos fijos, tal como pide la Actividad N°2.
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  animateCounters();
  startPulseFeed();
  setupContactForm();
});

/* ---------- 1. Animación de contadores (KPIs) ---------- */
function animateCounters() {
  const counters = document.querySelectorAll('[data-count]');

  counters.forEach((el) => {
    const target = parseFloat(el.getAttribute('data-count'));
    const suffix = el.getAttribute('data-suffix') ?? '';
    const isDecimal = String(target).includes('.');
    const duration = 1400;
    const start = performance.now();

    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      const value = target * eased;

      el.textContent = isDecimal
        ? value.toFixed(2) + suffix
        : Math.round(value) + suffix;

      if (progress < 1) requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  });
}

/* ---------- 2. Feed simulado del "pulso" de la red ---------- */
function startPulseFeed() {
  const stops = [
    'Plaza Ñuñoa', 'Av. Vicuña Mackenna', 'Irarrázaval / Villaseca',
    'Los Leones', 'Departamental / Gran Avenida', 'Estación Central'
  ];

  const nameEl = document.getElementById('pulseStopName');
  const timeEl = document.getElementById('pulseStopTime');
  if (!nameEl || !timeEl) return;

  let seconds = 0;

  setInterval(() => {
    seconds = Math.floor(Math.random() * 8) + 1;
    const stop = stops[Math.floor(Math.random() * stops.length)];
    nameEl.textContent = stop;
    timeEl.textContent = `${seconds}s`;
  }, 3200);
}

/* ---------- 3. Formulario de contacto (solo validación) ---------- */
function setupContactForm() {
  const form = document.getElementById('contactForm');
  const statusEl = document.getElementById('formStatus');
  if (!form) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault(); // nunca se envía a un servidor

    const fields = {
      name: form.elements['name'],
      email: form.elements['email'],
      message: form.elements['message'],
    };

    const errors = validate(fields);
    renderErrors(errors);

    if (Object.keys(errors).length > 0) {
      statusEl.textContent = '';
      return;
    }

    const payload = {
      name: fields.name.value.trim(),
      email: fields.email.value.trim(),
      message: fields.message.value.trim(),
      timestamp: new Date().toISOString(),
    };

    // Punto de integración futuro (Actividad N°3):
    // aquí iría un fetch(`${API_URL}/contacto`, { method: 'POST', body: JSON.stringify(payload) })
    console.log('Formulario validado correctamente. Payload simulado:', payload);

    statusEl.textContent = `Gracias, ${payload.name}. Tu solicitud quedó registrada (simulado).`;
    form.reset();

    // Simulación visible para quien no revise la consola del navegador
    window.alert('Formulario válido ✅ (simulado, aún sin conexión a un backend)');
  });
}

function validate({ name, email, message }) {
  const errors = {};

  if (!name.value.trim() || name.value.trim().length < 3) {
    errors.name = 'Ingresa tu nombre completo (mínimo 3 caracteres).';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email.value.trim())) {
    errors.email = 'Ingresa un correo válido, ej: nombre@dominio.cl';
  }

  if (!message.value.trim() || message.value.trim().length < 10) {
    errors.message = 'Cuéntanos un poco más (mínimo 10 caracteres).';
  }

  return errors;
}

function renderErrors(errors) {
  const errorFields = ['name', 'email', 'message'];

  errorFields.forEach((fieldName) => {
    const input = document.getElementById(fieldName);
    const errorEl = document.querySelector(`[data-error-for="${fieldName}"]`);
    const wrapper = input.closest('.field');

    if (errors[fieldName]) {
      errorEl.textContent = errors[fieldName];
      wrapper.classList.add('field--invalid');
    } else {
      errorEl.textContent = '';
      wrapper.classList.remove('field--invalid');
    }
  });
}
