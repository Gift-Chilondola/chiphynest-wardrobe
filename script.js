const whatsappNumber = '260966406892';

document.addEventListener('DOMContentLoaded', () => {
  const menuButton = document.getElementById('menu-toggle');
  const siteMenu = document.getElementById('site-menu');

  if (menuButton && siteMenu) {
    const closeMenu = () => {
      siteMenu.classList.remove('is-open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open navigation');
    };

    menuButton.addEventListener('click', () => {
      const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
      siteMenu.classList.toggle('is-open', !isOpen);
      menuButton.setAttribute('aria-expanded', String(!isOpen));
      menuButton.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
    });

    siteMenu.addEventListener('click', (event) => {
      if (event.target.closest('a')) closeMenu();
    });

    document.addEventListener('click', (event) => {
      if (!siteMenu.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
        closeMenu();
        menuButton.focus();
      }
    });
  }

  document.querySelectorAll('[data-product]').forEach((link) => {
    const productName = link.dataset.product;
    const message = `Hello Chiphynest Wardrobe, I would like to ask about the ${productName}. Could you please share its current availability, sizes and price?`;
    link.href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.setAttribute('aria-label', `Ask about ${productName} on WhatsApp`);
  });

  const form = document.getElementById('inquiry-form');
  const formMessage = document.getElementById('form-message');

  if (form && formMessage) {
    form.hidden = false;
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;

      const name = form.elements.name.value.trim();
      const interest = form.elements.interest.value;
      const details = form.elements.message.value.trim();

      if (!name) {
        form.elements.name.setCustomValidity('Please enter your name.');
        form.elements.name.reportValidity();
        form.elements.name.addEventListener('input', () => form.elements.name.setCustomValidity(''), { once: true });
        return;
      }

      const message = [
        `Hello Chiphynest Wardrobe, my name is ${name}.`,
        `I am interested in ${interest}.`,
        details ? `A little more about what I am looking for: ${details}` : '',
      ].filter(Boolean).join('\n');
      const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

      formMessage.replaceChildren();
      formMessage.append('Your enquiry is ready. ');
      const link = document.createElement('a');
      link.href = whatsappUrl;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = 'Open WhatsApp to review and send it.';
      formMessage.append(link);
      link.focus();
    });
  }

  const year = document.getElementById('current-year');
  if (year) year.textContent = String(new Date().getFullYear());
});
