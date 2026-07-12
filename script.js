document.addEventListener('DOMContentLoaded', () => {
  const header = document.querySelector('.site-header');
  const navToggle = document.querySelector('.nav-toggle');
  const siteNav = document.querySelector('.site-nav');
  const navLinks = document.querySelectorAll('.site-nav .nav-link');
  const sections = Array.from(document.querySelectorAll('main section[id]'));
  const form = document.getElementById('contact-form');
  const formMessage = document.getElementById('form-message');

  const handleHeaderState = () => {
    header?.classList.toggle('scrolled', window.scrollY > 24);
  };

  handleHeaderState();
  window.addEventListener('scroll', handleHeaderState, { passive: true });

  navToggle?.addEventListener('click', () => {
    const isOpen = siteNav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 780) {
        siteNav.classList.remove('open');
        navToggle?.setAttribute('aria-expanded', 'false');
      }
    });
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((link) => {
            const targetId = link.getAttribute('href')?.slice(1);
            link.classList.toggle('active', targetId === entry.target.id);
          });
        }
      });
    },
    { threshold: 0.6 }
  );

  sections.forEach((section) => observer.observe(section));

  form?.addEventListener('submit', (event) => {
    event.preventDefault();

    formMessage.textContent = 'Thank you for reaching out! A project manager will review your submission and contact you shortly.';
    formMessage.classList.add('visible');
    form.reset();

    window.setTimeout(() => {
      formMessage.classList.remove('visible');
    }, 5000);
  });
});
