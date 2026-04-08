// =============================================
    // Hamburger toggle
    // =============================================
    (function () {
      const btn = document.querySelector('.header__hamburger');
      const nav = document.getElementById('mobile-nav');

      if (!btn || !nav) return;

      btn.addEventListener('click', function () {
        const expanded = btn.getAttribute('aria-expanded') === 'true';
        btn.setAttribute('aria-expanded', String(!expanded));
        nav.classList.toggle('is-open', !expanded);
      });

      // Close on outside click
      document.addEventListener('click', function (e) {
        if (!btn.contains(e.target) && !nav.contains(e.target)) {
          btn.setAttribute('aria-expanded', 'false');
          nav.classList.remove('is-open');
        }
      });
    }());

    // =============================================
    // Resource Library â€“ doc switcher
    // =============================================
    (function () {
      const docs = [
        {
          title: 'FogSHIELD Brochure',
          desc:  'Complete product overview covering features, technical capabilities, fog output rates, and coverage specifications for all FogSHIELD models.'
        },
        {
          title: 'Strong Room Brochure',
          desc:  'Detailed engineering specs including fog output rates, coverage areas, fluid consumption, and integration protocols.'
        },
        {
          title: 'Cash Van Brochure',
          desc:  'Specialised mobile deployment documentation with integration guidelines for cash-in-transit and vehicle-based security applications.'
        }
      ];

      const items    = document.querySelectorAll('.resources__doc-item');
      const titleEl  = document.querySelector('.resources__doc-title');
      const descEl   = document.querySelector('.resources__doc-desc');

      items.forEach(function (item) {
        item.addEventListener('click', function () {
          const idx = parseInt(item.getAttribute('data-doc'), 10);
          items.forEach(function (i) { i.classList.remove('active'); });
          item.classList.add('active');
          if (titleEl) titleEl.textContent = docs[idx].title;
          if (descEl)  descEl.textContent  = docs[idx].desc;
        });
      });
    }());


