const KEY = 'theme';
const root = document.documentElement;
const system = matchMedia('(prefers-color-scheme: light)');
const toggle = document.getElementById('themeToggle');
const menu = document.getElementById('themeMenu');

function read() {
  try { return localStorage.getItem(KEY) || 'system'; } catch { return 'system'; }
}
let choice = read();

function apply() {
  const theme = choice === 'system' ? (system.matches ? 'dark' : 'light') : choice;
  root.dataset.theme = theme;
  root.dataset.bsTheme = theme;
  root.style.colorScheme = theme;
  toggle.dataset.choice = choice;
  const item = menu.querySelector(`[data-value="${choice}"]`);
  menu.querySelectorAll('button').forEach(b => b.setAttribute('aria-checked', String(b === item)));
}

function setOpen(open) {
  menu.hidden = !open;
  toggle.setAttribute('aria-expanded', String(open));
}

toggle.addEventListener('click', () => setOpen(menu.hidden));
menu.addEventListener('click', e => {
  const button = e.target.closest('button');
  if (!button) return;
  choice = button.dataset.value;
  try { localStorage.setItem(KEY, choice); } catch { }
  apply();
  setOpen(false);
  toggle.focus();
});
document.addEventListener('click', e => { if (!e.target.closest('.theme-picker')) setOpen(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') setOpen(false); });
system.addEventListener('change', apply);
apply();