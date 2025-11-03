// Smooth scroll
document.querySelectorAll('nav ul li a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    document.querySelector(link.getAttribute('href')).scrollIntoView({
      behavior: 'smooth'
    });
  });
});

// Back to top button
const topBtn = document.createElement('button');
topBtn.textContent = '↑';
topBtn.className = 'top-btn';
document.body.appendChild(topBtn);

topBtn.style.position = 'fixed';
topBtn.style.bottom = '25px';
topBtn.style.right = '25px';
topBtn.style.background = '#38bdf8';
topBtn.style.color = '#0f172a';
topBtn.style.border = 'none';
topBtn.style.borderRadius = '50%';
topBtn.style.width = '40px';
topBtn.style.height = '40px';
topBtn.style.cursor = 'pointer';
topBtn.style.display = 'none';

window.addEventListener('scroll', () => {
  if (window.scrollY > 250) {
    topBtn.style.display = 'block';
  } else {
    topBtn.style.display = 'none';
  }
});

topBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
