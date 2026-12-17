const lightboxLinks = document.querySelectorAll('.lightbox');

lightboxLinks.forEach(link => {
  link.addEventListener('click', event => {
    event.preventDefault();

    const lightbox = document.createElement('div');
    const image = document.createElement('img');
    const closeButton = document.createElement('button');

    lightbox.className = 'lightbox-modal';
    lightbox.setAttribute('role', 'dialog');
    lightbox.setAttribute('aria-modal', 'true');
    lightbox.setAttribute('aria-label', 'Enlarged image');
    image.src = link.href;
    image.alt = link.querySelector('img')?.alt || 'Enlarged portfolio image';
    closeButton.className = 'close';
    closeButton.type = 'button';
    closeButton.setAttribute('aria-label', 'Close image');
    closeButton.textContent = '×';

    lightbox.append(image, closeButton);
    document.body.appendChild(lightbox);
    closeButton.focus();

    const handleKeydown = event => {
      if (event.key === 'Escape') closeLightbox();
      if (event.key === 'Tab') { event.preventDefault(); closeButton.focus(); }
    };

    const closeLightbox = () => {
      lightbox.remove();
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handleKeydown);
      link.focus();
    };

    closeButton.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', event => {
      if (event.target === lightbox) closeLightbox();
    });
    document.addEventListener('keydown', handleKeydown);
    document.body.style.overflow = 'hidden';
  });
});

let lastScrollY = window.scrollY;
const header = document.querySelector('header');

if (header) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > lastScrollY && window.scrollY > 80) {
      header.classList.add('hide-nav');
      header.classList.remove('show-nav');
    } else {
      header.classList.remove('hide-nav');
      header.classList.add('show-nav');
    }
    lastScrollY = window.scrollY;
  });

  header.classList.add('show-nav');
}

const hamburger = document.querySelector('.hamburger');
const navUl = document.querySelector('nav ul');

if (hamburger && navUl) {
  hamburger.setAttribute('aria-expanded', 'false');
  navUl.id = navUl.id || 'site-menu';
  hamburger.setAttribute('aria-controls', navUl.id);
  hamburger.addEventListener('click', () => {
    const isOpen = navUl.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', String(isOpen));
  });
  const closeMenu = () => { navUl.classList.remove('open'); hamburger.setAttribute('aria-expanded', 'false'); };
  navUl.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && navUl.classList.contains('open')) { closeMenu(); hamburger.focus(); }
  });
}

const proposalForm = document.querySelector('#proposal-form');

if (proposalForm) {
  proposalForm.addEventListener('submit', event => {
    event.preventDefault();
    const formData = new FormData(proposalForm);
    const subject = `${formData.get('service')} enquiry from ${formData.get('name')}`;
    const body = [
      `Name: ${formData.get('name')}`,
      `Organization: ${formData.get('organization') || 'Not provided'}`,
      `Service: ${formData.get('service')}`,
      `Timeline: ${formData.get('timeline')}`,
      '',
      'Message:',
      formData.get('message')
    ].join('\n');
    const status = document.querySelector('#form-status');

    window.location.href = `mailto:sethsam213@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    if (status) status.textContent = 'Your email app should open with the enquiry prepared.';
  });
}
document.querySelectorAll('[data-package]').forEach(button => {
  button.addEventListener('click', () => {
    const service = document.querySelector('#service');
    const message = document.querySelector('#message');
    if (service) service.value = button.dataset.package;
    if (message && !message.value) message.value = `I would like a quote for the ${button.dataset.package} package.\n\nDetails: `;
    setTimeout(() => document.querySelector('#name')?.focus({ preventScroll: true }), 400);
  });
});
