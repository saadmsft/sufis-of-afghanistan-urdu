(() => {
  const key = 'saut-theme';
  const root = document.documentElement;
  const button = () => document.getElementById('theme-switch');
  function apply(dark) {
    root.dataset.theme = dark ? 'dark' : 'light';
    document.querySelector('meta[name="theme-color"]').content = dark ? '#121815' : '#f6f4ef';
    if (button()) {
      button().textContent = dark ? '☼  Light mode' : '☾  Dark mode';
      button().setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
    }
  }
  let dark = true;
  try { dark = localStorage.getItem(key) !== 'light'; } catch {}
  apply(dark);
  document.addEventListener('DOMContentLoaded', () => {
    apply(dark);
    button().addEventListener('click', () => {
      dark = !dark; apply(dark);
      try { localStorage.setItem(key, root.dataset.theme); } catch {}
    });
  });
})();
