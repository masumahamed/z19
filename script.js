const openSearch = document.getElementById('openSearch');
const closeSearch = document.getElementById('closeSearch');
const searchCapsule = document.getElementById('searchCapsule');
const logoWrapper = document.getElementById('logoWrapper');
const headerActions = document.getElementById('headerActions');

// Search Animation Logic
openSearch.addEventListener('click', () => {
    searchCapsule.classList.add('active');
    logoWrapper.style.transform = 'translateX(-100px)';
    logoWrapper.style.opacity = '0';
    headerActions.style.transform = 'translateX(100px)';
    headerActions.style.opacity = '0';
    setTimeout(() => document.getElementById('searchInput').focus(), 400);
});

closeSearch.addEventListener('click', () => {
    searchCapsule.classList.remove('active');
    logoWrapper.style.transform = 'translateX(0)';
    logoWrapper.style.opacity = '1';
    headerActions.style.transform = 'translateX(0)';
    headerActions.style.opacity = '1';
});











let current = 0;
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');
const total = slides.length;

function showSlide(index) {
    current = (index + total) % total;

    slides.forEach((slide, i) => {
        slide.classList.remove('active');
        dots[i].classList.remove('active');
    });

    slides[current].classList.add('active');
    dots[current].classList.add('active');
}

function moveSlide(dir) {
    showSlide(current + dir);
    resetTimer();
}

function currentSlide(index) {
    showSlide(index);
    resetTimer();
}

// Auto Play
let timer = setInterval(() => moveSlide(1), 5000);

function resetTimer() {
    clearInterval(timer);
    timer = setInterval(() => moveSlide(1), 5000);
}

// Mobile Swipe
let startX = 0;
document.getElementById('slider').addEventListener('touchstart', e => startX = e.touches[0].clientX);
document.getElementById('slider').addEventListener('touchend', e => {
    let diff = startX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) moveSlide(diff > 0 ? 1 : -1);
});

// Start
showSlide(current);;





















const cards = document.querySelectorAll('.mega-card');

cards.forEach(card => {
  const accent = card.getAttribute('data-color');
  card.style.setProperty('--accent', accent);
  
  const iconContainer = card.querySelector('.magnetic-icon');
  const glow = card.querySelector('.glow-follow');
  const logos = card.querySelectorAll('.brand-logos i');
  
  // Logo cycling
  let currentLogoIndex = 0;
  setInterval(() => {
    logos[currentLogoIndex].classList.remove('active');
    currentLogoIndex = (currentLogoIndex + 1) % logos.length;
    logos[currentLogoIndex].classList.add('active');
  }, 1500);

  // Mouse/Touch movement
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    glow.style.opacity = "0.2";
    glow.style.left = `${x - 100}px`;
    glow.style.top = `${y - 100}px`;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const moveX = (x - centerX) / 20;
    const moveY = (y - centerY) / 10;
    
    iconContainer.style.transform = `translate(${moveX}px, ${moveY}px)`;
  });

  card.addEventListener('mouseleave', () => {
    glow.style.opacity = "0";
    iconContainer.style.transform = `translate(0, 0)`;
  });
});







// Island Nav Logic
function navigate(el, index) {
    document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
    el.classList.add('active');
    
    const blob = document.getElementById('navBlob');
    const width = el.offsetWidth;
    blob.style.transform = `translateX(${index * width}px)`;
    
    if (navigator.vibrate) navigator.vibrate(15);
}











