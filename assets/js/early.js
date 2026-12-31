// Runs before the first paint, so colours and dark mode do not flash.
try {
  var d = document.documentElement, c = JSON.parse(localStorage.getItem('ds-colors') || '[]'), m = localStorage.getItem('ds-admin-mode');
  c.forEach(function (x) { if (/^--(accent|on-accent|g1|g2|d1|d2)$/.test(x[0]) && /^#[0-9a-f]{3,6}$/i.test(x[1])) d.style.setProperty(x[0], x[1]); });
  (localStorage.getItem('ds-off') || '').split(' ').forEach(function (k) { if (k === 'video' || k === 'text') d.classList.add('no-' + k); }); // chats that are switched off
  if (/^\/(admin|owner)\//.test(location.pathname)) d.dataset.mode = m || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
} catch (e) { /* private mode */ }
