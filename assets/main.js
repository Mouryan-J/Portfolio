const root = document.documentElement;
const theme = document.getElementById('theme');
const isDark = () => (root.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')) === 'dark';
const label = () => { theme.textContent = isDark() ? 'Light mode' : 'Dark mode'; };
theme.addEventListener('click', () => {
  root.dataset.theme = isDark() ? 'light' : 'dark';
  try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
  label();
});
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', label);
label();

const buttons = document.querySelectorAll('[data-q]');
buttons.forEach(button => button.addEventListener('click', () => {
  buttons.forEach(b => b.setAttribute('aria-pressed', b === button));
  document.querySelectorAll('.answer').forEach(a => {
    a.classList.remove('on', 'sweep');
    if (a.id === 'a-' + button.dataset.q) a.classList.add('on', 'sweep');
  });
}));
