const root = document.documentElement;
const toggle = document.getElementById('themeToggle');
const menu = document.getElementById('themeMenu');

let choice = 'system'; // not saved, so every load resets

function apply() {
  const theme = choice === 'dark' ? 'dark' : 'light';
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
  apply();
  setOpen(false);
  toggle.focus();
});
document.addEventListener('click', e => { if (!e.target.closest('.theme-picker')) setOpen(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') setOpen(false); });
apply();