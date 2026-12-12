// Minimal enhancements for ThatStung!
document.addEventListener('DOMContentLoaded', () => {
  // Close mobile menu when a link is clicked
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      document.querySelector('.nav-links')?.classList.remove('open');
    });
  });
});
