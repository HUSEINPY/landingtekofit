(() => {
  'use strict';

  const WHATSAPP_NUMBER = '595961244434';
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ------------------------------------------------------------------------
     Current year
     ---------------------------------------------------------------------- */
  const year = document.getElementById('current-year');
  if (year) {
    year.textContent = String(new Date().getFullYear());
  }

  /* ------------------------------------------------------------------------
     Header: scrolled state, scroll progress, active link
     ---------------------------------------------------------------------- */
  const header = document.getElementById('site-header');
  const progress = document.getElementById('header-progress');
  const navLinks = Array.from(document.querySelectorAll('.site-header .nav-link'));
  const spySections = navLinks
    .map((link) => {
      const id = link.getAttribute('href');
      return id && id.startsWith('#') ? document.querySelector(id) : null;
    })
    .filter(Boolean);

  let scrollFrame = null;

  const updateOnScroll = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    if (header) {
      header.classList.toggle('is-scrolled', scrollTop > 12);
    }

    if (progress) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = `${max > 0 ? Math.min((scrollTop / max) * 100, 100) : 0}%`;
    }

    if (spySections.length) {
      const marker = scrollTop + Math.min(window.innerHeight * 0.32, 240);
      let current = null;

      spySections.forEach((section) => {
        if (section.offsetTop <= marker) {
          current = section;
        }
      });

      navLinks.forEach((link) => {
        const id = link.getAttribute('href');
        const isActive = Boolean(current && id === `#${current.id}`);
        link.classList.toggle('is-active', isActive);
        if (isActive) {
          link.setAttribute('aria-current', 'location');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    }

    const backToTop = document.getElementById('back-to-top');
    if (backToTop) {
      backToTop.classList.toggle('is-visible', scrollTop > 640);
    }

    scrollFrame = null;
  };

  const requestScrollUpdate = () => {
    if (scrollFrame === null) {
      scrollFrame = window.requestAnimationFrame(updateOnScroll);
    }
  };

  window.addEventListener('scroll', requestScrollUpdate, { passive: true });
  window.addEventListener('resize', requestScrollUpdate);
  updateOnScroll();

  /* ------------------------------------------------------------------------
     Mobile menu
     ---------------------------------------------------------------------- */
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  let menuIsOpen = false;
  let lastFocused = null;

  const setMenuLabel = (isOpen) => {
    if (!menuToggle) return;
    menuToggle.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
    const srText = menuToggle.querySelector('.sr-only');
    if (srText) srText.textContent = isOpen ? 'Cerrar menú' : 'Abrir menú';
  };

  const openMenu = () => {
    if (!menuToggle || !mobileMenu || menuIsOpen) return;
    menuIsOpen = true;
    lastFocused = document.activeElement;
    mobileMenu.classList.add('is-open');
    mobileMenu.setAttribute('aria-hidden', 'false');
    if ('inert' in mobileMenu) mobileMenu.inert = false;
    menuToggle.setAttribute('aria-expanded', 'true');
    document.body.classList.add('menu-open');
    setMenuLabel(true);

    window.setTimeout(() => {
      const firstLink = mobileMenu.querySelector('a');
      if (firstLink) firstLink.focus({ preventScroll: true });
    }, 180);
  };

  const closeMenu = ({ returnFocus = true } = {}) => {
    if (!menuToggle || !mobileMenu || !menuIsOpen) return;
    menuIsOpen = false;
    mobileMenu.classList.remove('is-open');
    mobileMenu.setAttribute('aria-hidden', 'true');
    if ('inert' in mobileMenu) mobileMenu.inert = true;
    menuToggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-open');
    setMenuLabel(false);

    if (returnFocus) {
      const target = lastFocused instanceof HTMLElement ? lastFocused : menuToggle;
      target.focus({ preventScroll: true });
    }
  };

  if (menuToggle && mobileMenu) {
    if ('inert' in mobileMenu) mobileMenu.inert = true;

    menuToggle.addEventListener('click', () => {
      if (menuIsOpen) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    mobileMenu.addEventListener('click', (event) => {
      const target = event.target;
      if (target instanceof Element && target.closest('a')) {
        closeMenu({ returnFocus: false });
      }
    });

    document.addEventListener('keydown', (event) => {
      if (!menuIsOpen) return;

      if (event.key === 'Escape') {
        closeMenu();
        return;
      }

      if (event.key !== 'Tab') return;

      const menuFocusables = Array.from(
        mobileMenu.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
      ).filter((element) => element instanceof HTMLElement && element.offsetParent !== null);

      if (!menuFocusables.length) return;

      const firstFocusable = menuFocusables[0];
      const lastFocusable = menuFocusables[menuFocusables.length - 1];

      if (event.shiftKey && document.activeElement === firstFocusable) {
        event.preventDefault();
        menuToggle.focus();
      } else if (event.shiftKey && document.activeElement === menuToggle) {
        event.preventDefault();
        lastFocusable.focus();
      } else if (!event.shiftKey && document.activeElement === lastFocusable) {
        event.preventDefault();
        menuToggle.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth >= 1024 && menuIsOpen) {
        closeMenu({ returnFocus: false });
      }
    });
  }

  /* ------------------------------------------------------------------------
     Scroll reveals
     ---------------------------------------------------------------------- */
  const revealElements = document.querySelectorAll('[data-reveal]');

  if ('IntersectionObserver' in window && !prefersReducedMotion.matches) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -6% 0px' }
    );

    revealElements.forEach((element) => revealObserver.observe(element));
  } else {
    revealElements.forEach((element) => element.classList.add('is-visible'));
  }

  /* ------------------------------------------------------------------------
     Pricing → preselect plan in form
     ---------------------------------------------------------------------- */
  const planSelect = document.getElementById('plan');
  const planLinks = document.querySelectorAll('[data-plan-choice]');

  const setPlan = (value) => {
    if (!planSelect || !value) return;
    const option = Array.from(planSelect.options).find((item) => item.value === value);
    if (option) planSelect.value = value;
  };

  planLinks.forEach((link) => {
    link.addEventListener('click', () => {
      const choice = link.getAttribute('data-plan-choice');
      setPlan(choice || '');
    });
  });

  const planFromUrl = new URLSearchParams(window.location.search).get('plan');
  if (planFromUrl) {
    const normalized = planFromUrl.toLowerCase();
    const aliases = {
      free: 'free',
      gratis: 'free',
      tradicional: 'tradicional',
      starter: 'tradicional',
      pro: 'pro'
    };
    setPlan(aliases[normalized] || '');
  }

  /* ------------------------------------------------------------------------
     Demo form → WhatsApp
     ---------------------------------------------------------------------- */
  const demoForm = document.getElementById('demo-form');
  const successBox = document.getElementById('form-success');
  const fallbackLink = document.getElementById('whatsapp-fallback');

  const cleanValue = (value) => String(value || '').trim();

  const openWhatsApp = (url) => {
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  if (demoForm) {
    demoForm.addEventListener('submit', (event) => {
      event.preventDefault();

      if (!demoForm.checkValidity()) {
        demoForm.reportValidity();
        return;
      }

      const data = new FormData(demoForm);
      const selectedPlan = planSelect && planSelect.selectedIndex >= 0
        ? cleanValue(planSelect.options[planSelect.selectedIndex].text)
        : '';

      const lines = [
        'Hola Tekofit 👋',
        'Quiero agendar una demo.',
        '',
        `Nombre: ${cleanValue(data.get('nombre'))}`,
        `Email: ${cleanValue(data.get('email'))}`,
        `WhatsApp: ${cleanValue(data.get('whatsapp'))}`,
        `Perfil: ${cleanValue(data.get('perfil'))}`,
        `Alumnos a cargo: ${cleanValue(data.get('alumnos'))}`,
        `Plan de interés: ${selectedPlan}`,
        '',
        'Sobre mi trabajo:',
        cleanValue(data.get('mensaje'))
      ];

      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;

      if (fallbackLink) fallbackLink.href = url;
      if (successBox) {
        successBox.classList.add('is-visible');
        successBox.setAttribute('tabindex', '-1');
        successBox.focus({ preventScroll: false });
      }

      openWhatsApp(url);
    });
  }

  /* ------------------------------------------------------------------------
     FAQ: one answer open at a time
     ---------------------------------------------------------------------- */
  const faqItems = Array.from(document.querySelectorAll('.faq-item'));

  faqItems.forEach((item) => {
    item.addEventListener('toggle', () => {
      if (!item.open) return;
      faqItems.forEach((other) => {
        if (other !== item && other.open) other.open = false;
      });
    });
  });

  /* ------------------------------------------------------------------------
     Back to top
     ---------------------------------------------------------------------- */
  const backToTop = document.getElementById('back-to-top');

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion.matches ? 'auto' : 'smooth'
      });
    });
  }
})();
