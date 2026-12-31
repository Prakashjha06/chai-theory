// Mobile menu
const toggle = document.querySelector('.nav-toggle');
const links = document.querySelector('.nav-links');

function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  links.classList.toggle('is-open', open);
}

toggle.hidden = false;
toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
links.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenu(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    toggle.focus();
  }
});
matchMedia('(min-width: 56rem)').addEventListener('change', () => setMenu(false));

// Contact form
const form = document.querySelector('#contact-form');
const status = form.querySelector('.form-status');
const button = form.querySelector('button[type="submit"]');
const fields = [...form.querySelectorAll('input, textarea')];

function messageFor(field) {
  const value = field.value.trim();
  if (!value) return `Please enter your ${field.name}.`;
  if (field.type === 'email' && field.validity.typeMismatch) return 'Enter an email like name@example.com.';
  if (field.minLength > 0 && value.length < field.minLength) return `Write at least ${field.minLength} characters.`;
  return '';
}

function validate(field) {
  const message = messageFor(field);
  field.setAttribute('aria-invalid', String(Boolean(message)));
  document.getElementById(`${field.name}-error`).textContent = message;
  return !message;
}

form.noValidate = true;
fields.forEach((field) => {
  field.addEventListener('input', () => {
    status.textContent = '';
    if (field.getAttribute('aria-invalid') === 'true') validate(field);
  });
});

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const invalid = fields.filter((field) => !validate(field));
  if (invalid.length) {
    status.textContent = '';
    invalid[0].focus();
    return;
  }

  const { endpoint } = form.dataset;
  if (!endpoint) {
    status.textContent = 'This is a demo, so your message was not sent. Email hello@example.com instead.';
    return;
  }

  button.disabled = true;
  status.textContent = 'Sending…';
  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' },
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    form.reset();
    fields.forEach((field) => field.removeAttribute('aria-invalid'));
    status.textContent = 'Thanks! Your message is on its way.';
  } catch {
    status.textContent = 'That did not send. Please try again or email us.';
  } finally {
    button.disabled = false;
  }
});
