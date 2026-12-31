(()=>{
  if(document.body.dataset.page==='project'){
    // Read the record's theme both now and after asynchronous project loading.
    function applyProjectTheme(){
      const day=document.body.dataset.projectTheme!=='night';
      document.documentElement.classList.toggle('day',day);
      document.body.classList.toggle('day',day);
    }
    window.addEventListener('project-theme',applyProjectTheme);
    applyProjectTheme();
    return;
  }

  const root = document.documentElement;
  const key = 'field-notes-theme';
  let theme = 'night';

  // Start each direct or external visit in dark mode. Keep a manual choice
  // only while navigating or reloading in the current tab.
  function readTheme() {
    try {
      return sessionStorage.getItem(key) === 'day' ? 'day' : 'night';
    } catch {
      return 'night';
    }
  }

  const navigation = performance.getEntriesByType('navigation')[0];
  if (document.referrer.startsWith(location.origin + '/') ||
      navigation?.type === 'reload' || navigation?.type === 'back_forward') {
    theme = readTheme();
  } else {
    try { sessionStorage.removeItem(key); } catch {}
  }

  function applyTheme() {
    const day = theme === 'day';
    root.classList.toggle('day', day);
    document.body.classList.toggle('day', day);
    root.style.colorScheme = day ? 'light' : 'dark';
  }

  // Run at the start of the body, before the page and its canvases render.
  applyTheme();

  document.addEventListener('DOMContentLoaded', () => {
    const footer = document.querySelector('.editorial-footer');
    if (footer) footer.textContent = '© ' + Math.max(2026, new Date().getFullYear()) + ' SPO+';
    const button = document.getElementById('site-theme');
    const frame = document.getElementById('jupi-companion');
    function send() {
      if (frame) frame.contentWindow.postMessage({type: 'site-theme', theme}, location.origin);
    }
    function updateControls() {
      if (button) {
        const day = theme === 'day';
        button.setAttribute('aria-checked', String(day));
        button.title = day ? 'Switch to night mode' : 'Switch to daylight mode';
        button.setAttribute('aria-label', button.title);
      }
      window.dispatchEvent(new CustomEvent('site-theme', {detail: theme}));
      send();
    }
    if (button) {
      button.textContent = '';
      button.setAttribute('role', 'switch');
      button.removeAttribute('aria-pressed');
      button.onclick = () => {
        theme = theme === 'day' ? 'night' : 'day';
        try { sessionStorage.setItem(key, theme); } catch {}
        applyTheme();
        updateControls();
      };
    }
    if (frame) frame.addEventListener('load', send);

    const page = location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.site-links a').forEach(a => {
      if (a.getAttribute('href') === page) a.setAttribute('aria-current', 'page');
    });
    updateControls();

    // A page restored from the back/forward cache may have an older choice.
    window.addEventListener('pageshow', event => {
      if (!event.persisted) return;
      theme = readTheme();
      applyTheme();
      updateControls();
    });
  });
})();
