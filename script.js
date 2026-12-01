(() => {
  const header = document.querySelector('.site-header');
  const menuBtn = document.getElementById('menuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  const year = document.getElementById('year');

  if (year) year.textContent = new Date().getFullYear();

  const setScrolled = () => {
    if (header) header.classList.toggle('scrolled', window.scrollY > 8);
  };
  setScrolled();
  window.addEventListener('scroll', setScrolled, { passive: true });

  const setMenu = (open) => {
    if (!menuBtn || !mobileMenu) return;
    menuBtn.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    mobileMenu.hidden = !open;
    document.body.classList.toggle('menu-open', open);
  };

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => setMenu(mobileMenu.hidden));
    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenu(false));
    });
    window.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') setMenu(false);
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 980) setMenu(false);
    });
  }

  const revealItems = Array.from(document.querySelectorAll('[data-reveal]'));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    );
    revealItems.forEach((item) => observer.observe(item));

    // Safety net: never leave content hidden if scrolling is unavailable.
    window.setTimeout(() => {
      revealItems.forEach((item) => item.classList.add('is-visible'));
    }, 7000);
  }

  const remindBtn = document.getElementById('remindBtn');
  const remindBtnText = document.getElementById('remindBtnText');
  const toast = document.getElementById('reminderToast');
  const toastDetail = document.getElementById('toastDetail');
  const defaultLabel = 'Remind me in 2 days';
  let toastTimer = 0;
  let reminderCount = 0;

  if (remindBtn && remindBtnText && toast) {
    remindBtn.addEventListener('click', () => {
      reminderCount += 1;
      remindBtn.classList.add('is-set');
      remindBtnText.textContent = 'Reminder set';
      if (toastDetail) {
        toastDetail.textContent =
          reminderCount === 1
            ? 'Thursday, 9:00 AM · Invoice #2041'
            : `Reminder ${reminderCount} set · Invoice #2041`;
      }
      toast.classList.add('show');
      window.clearTimeout(toastTimer);
      toastTimer = window.setTimeout(() => {
        remindBtn.classList.remove('is-set');
        remindBtnText.textContent = defaultLabel;
        toast.classList.remove('show');
      }, 5200);
    });
  }
})();
