// Sets the colour scheme before first paint. Served as a file because the
// Content-Security-Policy blocks the inline version that Toha puts in <head>.
(function () {
  let theme = localStorage.getItem('theme-scheme') || localStorage.getItem('darkmode:color-scheme') || 'system';
  if (theme === 'system') {
    theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  document.documentElement.setAttribute('data-theme', theme);
})();
