// assets/js/theme.js
(function() {
  const savedTheme = localStorage.getItem('site-theme') || 'default';
  document.documentElement.setAttribute('data-theme', savedTheme);
})();

document.addEventListener('DOMContentLoaded', () => {
  const trigger = document.getElementById('themeTrigger');
  const panel = document.getElementById('themePanel');
  const themeOptions = document.querySelectorAll('[data-theme-choice]');
  
  if (!trigger || !panel) return; 

  const validThemes = ['default', 'light', 'dark'];

  function applyTheme(theme) {
    if (!validThemes.includes(theme)) theme = 'default';
    document.documentElement.setAttribute('data-theme', theme);
    
    themeOptions.forEach((option) => {
      option.setAttribute('aria-pressed', String(option.dataset.themeChoice === theme));
    });

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      const themeColors = { default: '#0D0E20', light: '#f7f6fb', dark: '#2A2529' };
      metaTheme.setAttribute('content', themeColors[theme]);
    }

    localStorage.setItem('site-theme', theme);
  }

  function openPanel() {
    panel.hidden = false;
    panel.setAttribute('aria-hidden', 'false');
    requestAnimationFrame(() => panel.classList.add('is-open'));
    trigger.setAttribute('aria-expanded', 'true');
  }

  function closePanel() {
    panel.classList.remove('is-open');
    panel.setAttribute('aria-hidden', 'true');
    trigger.setAttribute('aria-expanded', 'false');
    setTimeout(() => {
      if (!panel.classList.contains('is-open')) panel.hidden = true;
    }, 200);
  }

  trigger.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = trigger.getAttribute('aria-expanded') === 'true';
    isOpen ? closePanel() : openPanel();
  });

  themeOptions.forEach((option) => {
    option.addEventListener('click', () => {
      applyTheme(option.dataset.themeChoice);
      closePanel();
    });
  });

  document.addEventListener('click', (event) => {
    if (!panel.hidden && !panel.contains(event.target) && !trigger.contains(event.target)) {
      closePanel();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !panel.hidden) {
      closePanel();
      trigger.focus();
    }
  });

  const currentTheme = document.documentElement.getAttribute('data-theme');
  applyTheme(currentTheme);
});
