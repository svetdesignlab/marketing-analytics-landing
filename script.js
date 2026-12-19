
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
const header = document.querySelector('.header');

const prefersReducedMotion = window.matchMedia(
  '(prefers-reduced-motion: reduce)'
).matches;

const isTouchDevice = window.matchMedia(
  '(hover: none), (pointer: coarse)'
).matches;

// Мобильное меню
if (menuButton && nav) {
  menuButton.setAttribute('aria-expanded', 'false');

  menuButton.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');

    menuButton.setAttribute('aria-expanded', String(isOpen));
    document.body.classList.toggle('menu-open', isOpen);
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('menu-open');
    });
  });

  document.addEventListener('click', (event) => {
    if (
      nav.classList.contains('open') &&
      !nav.contains(event.target) &&
      !menuButton.contains(event.target)
    ) {
      nav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('menu-open');
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
      nav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('menu-open');
      menuButton.focus();
    }
  });
}

// Изменение шапки при прокрутке
if (header) {
  let scrollScheduled = false;

  const updateHeader = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 30);
    scrollScheduled = false;
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!scrollScheduled) {
        window.requestAnimationFrame(updateHeader);
        scrollScheduled = true;
      }
    },
    { passive: true }
  );

  updateHeader();
}

// Аккордеон: одновременно открыт только один вопрос
const faqItems = document.querySelectorAll('.faq-list details');

faqItems.forEach((item) => {
  item.addEventListener('toggle', () => {
    if (!item.open) return;

    faqItems.forEach((other) => {
      if (other !== item) {
        other.open = false;
      }
    });
  });
});

// Плавное появление элементов при прокрутке
const revealTargets = document.querySelectorAll(
  '.feature-card, .steps article, .benefit-grid > div, .analytics-card, .quote-section blockquote, .final-cta'
);

if ('IntersectionObserver' in window && !prefersReducedMotion) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -35px 0px'
    }
  );

  revealTargets.forEach((element, index) => {
    element.classList.add('reveal');
    element.style.setProperty('--reveal-delay', `${(index % 4) * 90}ms`);
    revealObserver.observe(element);
  });
} else {
  revealTargets.forEach((element) => {
    element.classList.add('is-visible');
  });
}

// Подсветка карточек при движении указателя
if (!isTouchDevice && !prefersReducedMotion) {
  const interactiveCards = document.querySelectorAll(
    '.feature-card, .steps article, .analytics-card, .metric-card, .benefit-grid > div'
  );

  interactiveCards.forEach((card) => {
    card.addEventListener('pointermove', (event) => {
      const rect = card.getBoundingClientRect();

      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      card.style.setProperty('--pointer-x', `${x}px`);
      card.style.setProperty('--pointer-y', `${y}px`);
    });

    card.addEventListener('pointerleave', () => {
      card.style.removeProperty('--pointer-x');
      card.style.removeProperty('--pointer-y');
    });
  });
}

// Объёмный эффект главного дашборда
const dashboard = document.querySelector('.dashboard-window');

if (dashboard && !isTouchDevice && !prefersReducedMotion) {
  dashboard.addEventListener('pointermove', (event) => {
    const rect = dashboard.getBoundingClientRect();

    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    const rotateY = (x - 0.5) * 5;
    const rotateX = (0.5 - y) * 3;

    dashboard.style.setProperty('--dashboard-rotate-x', `${rotateX}deg`);
    dashboard.style.setProperty('--dashboard-rotate-y', `${rotateY}deg`);
  });

  dashboard.addEventListener('pointerleave', () => {
    dashboard.style.setProperty('--dashboard-rotate-x', '0deg');
    dashboard.style.setProperty('--dashboard-rotate-y', '0deg');
  });
}

// Деликатный параллакс декоративных элементов
const heroVisual = document.querySelector('.hero-visual');
const visualGlow = document.querySelector('.visual-glow');

if (heroVisual && visualGlow && !isTouchDevice && !prefersReducedMotion) {
  heroVisual.addEventListener('pointermove', (event) => {
    const rect = heroVisual.getBoundingClientRect();

    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    visualGlow.style.transform = `translate3d(${x * 22}px, ${y * 18}px, 0)`;
  });

  heroVisual.addEventListener('pointerleave', () => {
    visualGlow.style.transform = 'translate3d(0, 0, 0)';
  });
}

// Небольшой отклик кнопок на движение указателя
if (!isTouchDevice && !prefersReducedMotion) {
  const buttons = document.querySelectorAll('.button');

  buttons.forEach((button) => {
    button.addEventListener('pointermove', (event) => {
      const rect = button.getBoundingClientRect();

      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;

      button.style.setProperty('--button-x', `${x * 0.06}px`);
      button.style.setProperty('--button-y', `${y * 0.06}px`);
    });

    button.addEventListener('pointerleave', () => {
      button.style.setProperty('--button-x', '0px');
      button.style.setProperty('--button-y', '0px');
    });
  });
}

// Защита от случайного горизонтального переполнения
window.addEventListener('load', () => {
  document.documentElement.classList.add('page-loaded');
});
