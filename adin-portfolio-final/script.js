// Hide the intro once the page has had a moment to load.
    window.addEventListener('load', () => {
      const loader = document.getElementById('loader');
      window.setTimeout(() => loader.classList.add('is-hidden'), 850);
    });

    // Reveal sections as they enter the viewport.
    const revealItems = document.querySelectorAll('.hero, .section-heading, .about-copy, .project, .contact, footer');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      revealItems.forEach(item => item.classList.add('is-visible'));
    } else {
      revealItems.forEach(item => item.classList.add('reveal'));
      const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      }, { threshold: 0.12 });
      revealItems.forEach(item => revealObserver.observe(item));
    }
