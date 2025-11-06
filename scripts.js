// Highlight active navigation link based on current page URL
document.addEventListener('DOMContentLoaded', () => {
  const currentPath = window.location.pathname.split("/").pop();
  const links = document.querySelectorAll('nav a');

  links.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath || (href === 'index.html' && currentPath === '')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
});