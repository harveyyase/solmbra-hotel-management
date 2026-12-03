// assets/js/theme.js
(function () {
  'use strict';

  var VALID_THEMES = ['default', 'light', 'dark'];
  var THEME_COLORS = { default: '#0D0E20', light: '#F3F0E7', dark: '#1E1E1E' };

  function getSavedTheme() {
    try {
      var t = localStorage.getItem('site-theme');
      return VALID_THEMES.indexOf(t) !== -1 ? t : 'default';
    } catch (e) {
      return 'default';
    }
  }

  function saveTheme(theme) {
    try {
      localStorage.setItem('site-theme', theme);
    } catch (e) {
      /* storage unavailable, ignore */
    }
  }

  // 1. ANTI-FLASH (runs immediately)
  document.documentElement.setAttribute('data-theme', getSavedTheme());

  // 2. DROPDOWN LOGIC (runs after DOM is ready)
  document.addEventListener('DOMContentLoaded', function () {
    var trigger = document.getElementById('themeTrigger');
    var panel = document.getElementById('themePanel');
    var themeOptions = document.querySelectorAll('[data-theme-choice]');

    if (!trigger || !panel) return;

    var closeTimer = null;

    function applyTheme(theme) {
      if (VALID_THEMES.indexOf(theme) === -1) theme = 'default';
      document.documentElement.setAttribute('data-theme', theme);

      themeOptions.forEach(function (option) {
        option.setAttribute('aria-pressed', String(option.dataset.themeChoice === theme));
      });

      var metaTheme = document.querySelector('meta[name="theme-color"]');
      if (metaTheme) metaTheme.setAttribute('content', THEME_COLORS[theme]);

      saveTheme(theme);
    }

    function openPanel() {
      clearTimeout(closeTimer);
      panel.hidden = false;
      panel.setAttribute('aria-hidden', 'false');
      requestAnimationFrame(function () {
        panel.classList.add('is-open');
      });
      trigger.setAttribute('aria-expanded', 'true');
    }

    function closePanel(returnFocus) {
      panel.classList.remove('is-open');
      panel.setAttribute('aria-hidden', 'true');
      trigger.setAttribute('aria-expanded', 'false');
      if (returnFocus) trigger.focus();

      clearTimeout(closeTimer);
      closeTimer = setTimeout(function () {
        if (!panel.classList.contains('is-open')) panel.hidden = true;
      }, 200);
    }

    trigger.addEventListener('click', function (e) {
      e.stopPropagation();
      if (trigger.getAttribute('aria-expanded') === 'true') {
        closePanel(false);
      } else {
        openPanel();
      }
    });

    themeOptions.forEach(function (option) {
      option.addEventListener('click', function () {
        applyTheme(option.dataset.themeChoice);
        closePanel(true);
      });
    });

    document.addEventListener('click', function (event) {
      if (!panel.hidden && !panel.contains(event.target) && !trigger.contains(event.target)) {
        closePanel(false);
      }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !panel.hidden) {
        closePanel(true);
      }
    });

    applyTheme(document.documentElement.getAttribute('data-theme'));
  });
})();