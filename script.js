const navbar = document.querySelector('.navbar');
const loader = document.querySelector('.loader');
const progressBar = document.querySelector('.scroll-progress');
const backToTop = document.querySelector('.back-to-top');
const mouseGlow = document.querySelector('.mouse-glow');
const revealItems = document.querySelectorAll('.reveal');
const testimonials = document.querySelectorAll('.testimonial');
const sliderButtons = document.querySelectorAll('.slider-btn');
const newsletterForm = document.getElementById('newsletter-form');

window.addEventListener('load', () => {
  loader.classList.add('hidden');
  setTimeout(() => loader.remove(), 700);
});

window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const progress = maxScroll > 0 ? (scrollTop / maxScroll) * 100 : 0;

  progressBar.style.width = `${progress}%`;
  navbar.classList.toggle('scrolled', scrollTop > 40);
  backToTop.classList.toggle('show', scrollTop > 700);
});

window.addEventListener('mousemove', (event) => {
  mouseGlow.style.left = `${event.clientX}px`;
  mouseGlow.style.top = `${event.clientY}px`;
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealItems.forEach((item) => revealObserver.observe(item));

let currentTestimonial = 0;

function showTestimonial(index) {
  testimonials.forEach((item, i) => {
    item.classList.toggle('active', i === index);
  });
}

function rotateTestimonials(direction = 1) {
  currentTestimonial = (currentTestimonial + direction + testimonials.length) % testimonials.length;
  showTestimonial(currentTestimonial);
}

sliderButtons.forEach((button) => {
  button.addEventListener('click', () => {
    rotateTestimonials(button.dataset.dir === 'next' ? 1 : -1);
  });
});

setInterval(() => rotateTestimonials(1), 5000);

const countdownDate = new Date();
countdownDate.setDate(countdownDate.getDate() + 3);
countdownDate.setHours(countdownDate.getHours() + 12);

function updateCountdown() {
  const now = new Date();
  const diff = countdownDate - now;

  if (diff <= 0) {
    document.getElementById('days').textContent = '00';
    document.getElementById('hours').textContent = '00';
    document.getElementById('minutes').textContent = '00';
    document.getElementById('seconds').textContent = '00';
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  document.getElementById('days').textContent = String(days).padStart(2, '0');
  document.getElementById('hours').textContent = String(hours).padStart(2, '0');
  document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
  document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
}

updateCountdown();
setInterval(updateCountdown, 1000);

newsletterForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const button = newsletterForm.querySelector('button');
  button.textContent = 'Subscribed ✓';
  button.classList.add('btn-gold');
  newsletterForm.reset();
});

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
