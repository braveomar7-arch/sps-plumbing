const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#site-nav');

if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!open));
    nav.classList.toggle('is-open', !open);
  });

  nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    toggle.setAttribute('aria-expanded', 'false');
    nav.classList.remove('is-open');
  }));
}

const header = document.querySelector('.site-header');
if (header) {
  window.addEventListener('scroll', () => header.classList.toggle('is-scrolled', window.scrollY > 20), { passive: true });
}

const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();

const contactForm = document.querySelector('#contact-form');
const formStatus = document.querySelector('#form-status');

if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();

    if (!contactForm.reportValidity()) return;

    const data = new FormData(contactForm);
    const lines = [
      "Hello SPS, I would like help with a plumbing enquiry.",
      "",
      `Name: ${data.get('name') || ''}`,
      `Phone: ${data.get('phone') || ''}`,
      `Email: ${data.get('email') || 'Not provided'}`,
      `Postcode / area: ${data.get('postcode') || 'Not provided'}`,
      `Service: ${data.get('service') || 'General enquiry'}`,
      `Urgency: ${data.get('urgency') || 'Planned'}`,
      "",
      "Message:",
      `${data.get('message') || ''}`,
    ];

    const whatsappUrl = `https://wa.me/447440635999?text=${encodeURIComponent(lines.join('\n'))}`;

    if (formStatus) {
      formStatus.hidden = false;
      formStatus.className = 'alert success';
      formStatus.textContent = 'Your enquiry is ready. WhatsApp will open so you can review and send it to SPS.';
    }

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  });
}
