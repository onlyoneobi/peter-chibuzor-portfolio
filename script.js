const menuButton = document.querySelector('.menu-button');
const navLinks = document.querySelector('#nav-links');

if (menuButton && navLinks) {
  menuButton.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.addEventListener('click', (event) => {
    if (event.target.closest('a')) {
      navLinks.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
    }
  });
}

const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('visible'));
}

const flowTitle = document.querySelector('#flow-title');
const flowText = document.querySelector('#flow-text');
document.querySelectorAll('.flow-step').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.flow-step').forEach((item) => item.classList.remove('active'));
    button.classList.add('active');
    if (flowTitle) flowTitle.textContent = button.dataset.title || '';
    if (flowText) flowText.textContent = button.dataset.text || '';
  });
});

const form = document.querySelector('#enquiry-form');
const statusBox = document.querySelector('#form-status');

function setStatus(message, type) {
  if (!statusBox) return;
  statusBox.textContent = message;
  statusBox.className = `form-status ${type || ''}`.trim();
}

if (form) {
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const submitButton = form.querySelector('button[type="submit"]');
    const data = Object.fromEntries(new FormData(form).entries());

    if (!data.name || !data.email || !data.enquiryType || !data.preferredContact || !data.message) {
      setStatus('Please complete your name, email, enquiry type, preferred contact method and message.', 'error');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(data.email))) {
      setStatus('Please enter a valid email address.', 'error');
      return;
    }

    setStatus('Sending your enquiry...', '');
    if (submitButton) submitButton.disabled = true;

    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      const result = await response.json().catch(() => ({}));

      if (!response.ok || result.success !== true) {
        throw new Error(result.message || 'The enquiry could not be sent through the website.');
      }

      form.reset();
      setStatus('Thank you. Your enquiry has been sent to Peter. You can also continue on WhatsApp or Gmail below if your matter is urgent.', 'success');
    } catch (error) {
      setStatus('Sorry, the website enquiry could not be sent. Please use the WhatsApp enquiry or Gmail enquiry link below.', 'error');
    } finally {
      if (submitButton) submitButton.disabled = false;
    }
  });
}
