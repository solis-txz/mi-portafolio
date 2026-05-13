// Animación de las tarjetas al hacer scroll (Intersection Observer)
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.animationPlayState = 'running';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.hobby-card, .like-pill').forEach(el => {
  el.style.animationPlayState = 'paused';
  observer.observe(el);
});

// Pausa el marquee al pasar el ratón
const marqueeTrack = document.querySelector('.marquee-track');
marqueeTrack.addEventListener('mouseenter', () => {
  marqueeTrack.style.animationPlayState = 'paused';
});
marqueeTrack.addEventListener('mouseleave', () => {
  marqueeTrack.style.animationPlayState = 'running';
});