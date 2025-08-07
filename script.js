const themeToggle = document.getElementById('theme-toggle');
const body = document.body;


const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
  body.classList.add(savedTheme);
  themeToggle.textContent = savedTheme === 'dark-theme' ? '☀️' : '🌙';
}


themeToggle.addEventListener('click', () => {
  body.classList.toggle('dark-theme');

  const theme = body.classList.contains('dark-theme') ? 'dark-theme' : '';
  localStorage.setItem('theme', theme);

  themeToggle.textContent = body.classList.contains('dark-theme') ? '☀️' : '🌙';
});


themeToggle.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    themeToggle.click();
  }
});
