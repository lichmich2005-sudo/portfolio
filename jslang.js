/* ==========================================================================
   Persistent CZ / EN Language Switcher across all pages
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const langToggleBtn = document.getElementById('langToggle');
  let currentLang = localStorage.getItem('portfolioLang') || 'cs';

  function applyLanguage(lang) {
    document.documentElement.lang = lang;

    // Update all elements with data-cs and data-en attributes
    document.querySelectorAll('[data-cs][data-en]').forEach(el => {
      const text = el.getAttribute(lang === 'en' ? 'data-en' : 'data-cs');
      if (text !== null) {
        el.textContent = text;
      }
    });

    // Update placeholders if defined
    document.querySelectorAll('[data-placeholder-cs][data-placeholder-en]').forEach(el => {
      el.placeholder = el.getAttribute(lang === 'en' ? 'data-placeholder-en' : 'data-placeholder-cs');
    });

    if (langToggleBtn) {
      langToggleBtn.textContent = lang === 'en' ? 'EN / CZ' : 'CZ / EN';
    }
  }

  applyLanguage(currentLang);

  if (langToggleBtn) {
    langToggleBtn.addEventListener('click', () => {
      currentLang = currentLang === 'cs' ? 'en' : 'cs';
      localStorage.setItem('portfolioLang', currentLang);
      applyLanguage(currentLang);
    });
  }
});

