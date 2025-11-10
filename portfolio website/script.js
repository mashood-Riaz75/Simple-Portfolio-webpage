// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      document.querySelector(this.getAttribute('href')).scrollIntoView({
        behavior: 'smooth'
      });
    });
  });
  
  // Hero text animation (optional)
  const heroTitle = document.querySelector('.hero-title');
  window.addEventListener('load', () => {
    heroTitle.style.animation = 'fadeIn 2s forwards';
  });
  