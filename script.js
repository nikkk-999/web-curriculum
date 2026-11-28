// Menú móvil, cambio de tema y año automático.
const menuToggle = document.getElementById('menu-toggle');
const navigation = document.getElementById('navigation');
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = themeToggle.querySelector('.theme-icon');

// Recuperar el tema guardado; por defecto se muestra el modo claro.
const savedTheme = localStorage.getItem('portfolio-theme');
if (savedTheme === 'dark') {
  document.body.dataset.theme = 'dark';
}
updateThemeButton();

function updateThemeButton() {
  const isDark = document.body.dataset.theme === 'dark';
  themeIcon.textContent = isDark ? '☾' : '☀';
  themeToggle.setAttribute('aria-checked', String(isDark));
  themeToggle.setAttribute('aria-label', isDark ? 'Activar modo claro' : 'Activar modo oscuro');
  themeToggle.setAttribute('title', isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');
}

themeToggle.addEventListener('click', () => {
  const isDark = document.body.dataset.theme === 'dark';
  if (isDark) {
    delete document.body.dataset.theme;
    localStorage.setItem('portfolio-theme', 'light');
  } else {
    document.body.dataset.theme = 'dark';
    localStorage.setItem('portfolio-theme', 'dark');
  }
  updateThemeButton();
});

menuToggle.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', isOpen);
  menuToggle.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
  menuToggle.textContent = isOpen ? '✕' : '☰';
});

navigation.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navigation.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.textContent = '☰';
  });
});

document.getElementById('year').textContent = new Date().getFullYear();
