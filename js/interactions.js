/* =========================================================
   Sergio Basurto Schietekat — CV
   Interacciones: tema, scroll, revelado, copiar correo, PDF
   Sin dependencias. Progressive enhancement: la página
   funciona completa aunque este archivo no cargue.
   ========================================================= */
(function () {
  'use strict';

  var root = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  window.__cvReady = true;

  /* ---------- 1 · Tema claro / oscuro ---------- */
  var themeToggle = document.getElementById('themeToggle');

  function setTheme(theme, persist) {
    root.setAttribute('data-theme', theme);
    if (themeToggle) {
      var isDark = theme === 'dark';
      themeToggle.setAttribute('aria-pressed', String(isDark));
      themeToggle.setAttribute('aria-label', isDark ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro');
    }
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#08090B' : '#F4F1E9');
    if (persist) {
      try { localStorage.setItem('cv-theme', theme); } catch (e) {}
    }
  }

  setTheme(root.getAttribute('data-theme') === 'light' ? 'light' : 'dark', false);

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      setTheme(next, true);
    });
  }

  /* ---------- 2 · Botón de impresión / PDF ---------- */
  var printBtn = document.getElementById('printBtn');
  if (printBtn) {
    printBtn.addEventListener('click', function () {
      window.print();
    });
  }

  /* ---------- 3 · Progreso de lectura ---------- */
  var progressBar = document.getElementById('progressBar');
  var ticking = false;

  function updateProgress() {
    ticking = false;
    if (!progressBar) return;
    var scrollTop = window.scrollY || document.documentElement.scrollTop;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var ratio = max > 0 ? Math.min(scrollTop / max, 1) : 0;
    progressBar.style.width = (ratio * 100).toFixed(2) + '%';
  }

  window.addEventListener('scroll', function () {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(updateProgress);
    }
  }, { passive: true });

  updateProgress();

  /* ---------- 4 · Revelado al hacer scroll ---------- */
  var revealItems = document.querySelectorAll('[data-reveal]');

  if ('IntersectionObserver' in window && !reduceMotion.matches) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

    revealItems.forEach(function (item, index) {
      item.style.transitionDelay = Math.min(index % 4, 3) * 55 + 'ms';
      revealObserver.observe(item);
    });
  } else {
    revealItems.forEach(function (item) { item.classList.add('is-visible'); });
  }

  /* ---------- 5 · Sección activa en la navegación ---------- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav a[href^="#"]'));
  var sections = navLinks
    .map(function (link) { return document.querySelector(link.getAttribute('href')); })
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    var navObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (link) {
          var match = link.getAttribute('href') === '#' + entry.target.id;
          link.classList.toggle('is-active', match);
          if (match) {
            link.setAttribute('aria-current', 'true');
          } else {
            link.removeAttribute('aria-current');
          }
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

    sections.forEach(function (section) { navObserver.observe(section); });
  }

  /* ---------- 6 · Copiar correo ---------- */
  var copyBtn = document.getElementById('copyEmail');
  var toast = document.getElementById('toast');
  var toastTimer = null;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toast.classList.remove('is-visible');
    }, 2400);
  }

  function legacyCopy(text) {
    var area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    document.body.removeChild(area);
    return ok;
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var email = copyBtn.getAttribute('data-email') || '';

      function done(ok) {
        showToast(ok ? 'Correo copiado: ' + email : 'No se pudo copiar. Escríbelo a mano.');
        if (ok) {
          var label = copyBtn.querySelector('span');
          if (!label) return;
          var original = label.textContent;
          label.textContent = '¡Listo!';
          window.setTimeout(function () { label.textContent = original; }, 2000);
        }
      }

      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(email).then(function () { done(true); }, function () { done(legacyCopy(email)); });
      } else {
        done(legacyCopy(email));
      }
    });
  }

  /* ---------- 7 · Luz que sigue al puntero (solo escritorio) ---------- */
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  var pointerRaf = null;

  if (finePointer.matches && !reduceMotion.matches) {
    document.addEventListener('pointermove', function (event) {
      if (pointerRaf) return;
      pointerRaf = window.requestAnimationFrame(function () {
        pointerRaf = null;
        root.style.setProperty('--mx', event.clientX + 'px');
        root.style.setProperty('--my', event.clientY + 'px');
      });
    }, { passive: true });
  }

  /* ---------- 8 · Año del footer ---------- */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- 9 · Anclas internas: foco visible tras saltar ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function () {
      var id = link.getAttribute('href');
      if (!id || id === '#') return;
      var target = document.querySelector(id);
      if (!target) return;
      window.setTimeout(function () {
        target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
      }, 500);
    });
  });
})();
