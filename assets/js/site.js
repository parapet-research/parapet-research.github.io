/* =============================================================================
   PARAPET site — behaviour
   -----------------------------------------------------------------------------
   No dependencies, no build step. Adapted from project--template's main.js:
   theme toggle and copy button are the same; the top bar here is always
   visible, and the Cite buttons open a shared popup.
   ========================================================================== */
(function () {
  'use strict';

  var root = document.documentElement;

  /* ------------------------------------------------------------- theme -- */
  var toggle = document.getElementById('theme-toggle');

  function effectiveTheme() {
    if (root.dataset.theme) return root.dataset.theme;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  if (toggle) {
    toggle.addEventListener('click', function () {
      var next = effectiveTheme() === 'dark' ? 'light' : 'dark';
      root.dataset.theme = next;
      try { localStorage.setItem('theme', next); } catch (e) {}
      var meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute('content', next === 'dark' ? '#131314' : '#ffffff');
    });
  }

  /* -------------------------------------------- topbar hairline on scroll -- */
  var topbar = document.getElementById('topbar');
  var ticking = false;

  function onScroll() {
    if (topbar) topbar.classList.toggle('is-scrolled', (window.scrollY || window.pageYOffset) > 8);
    ticking = false;
  }

  window.addEventListener('scroll', function () {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(onScroll);
    }
  }, { passive: true });
  onScroll();

  /* ------------------------------------------------------ mobile menu -- */
  var menuBtn = document.getElementById('menu-toggle');
  var nav = document.getElementById('site-nav');

  if (menuBtn && nav) {
    menuBtn.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        nav.classList.remove('is-open');
        menuBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ------------------------------------------------------- cite popup -- */
  var dialog = document.getElementById('cite-dialog');
  var dialogCode = document.getElementById('cite-dialog-code');
  var dialogPaper = document.getElementById('cite-dialog-paper');

  if (dialog && typeof dialog.showModal === 'function') {
    document.querySelectorAll('[data-cite]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var src = document.getElementById(btn.dataset.cite);
        if (!src) return;
        dialogCode.textContent = src.content ? src.content.textContent : src.textContent;
        if (dialogPaper) dialogPaper.textContent = btn.dataset.citeTitle || '';
        dialog.showModal();
      });
    });

    dialog.querySelectorAll('[data-cite-close]').forEach(function (btn) {
      btn.addEventListener('click', function () { dialog.close(); });
    });

    /* A click that lands on the dialog element itself is a click on the
       dimmed backdrop around the panel. */
    dialog.addEventListener('click', function (e) {
      if (e.target === dialog) dialog.close();
    });
  }

  /* ------------------------------------------------------- copy button -- */
  document.querySelectorAll('[data-copy-target]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var el = document.getElementById(btn.dataset.copyTarget);
      if (!el) return;
      var text = el.textContent;

      var done = function () {
        var label = btn.querySelector('span');
        var original = label ? label.textContent : '';
        btn.classList.add('is-done');
        if (label) label.textContent = 'Copied';
        window.setTimeout(function () {
          btn.classList.remove('is-done');
          if (label) label.textContent = original;
        }, 1800);
      };

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(function () {});
      } else {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); done(); } catch (e) {}
        document.body.removeChild(ta);
      }
    });
  });
})();
