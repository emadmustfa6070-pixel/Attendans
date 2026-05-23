/* ========================
   EMAD MUSTAFA PORTFOLIO
   script.js
======================== */

// ========================
// LOADER
// ========================
const loader = document.getElementById('loader');
const loaderProgress = document.getElementById('loaderProgress');

let progress = 0;
const loaderInterval = setInterval(() => {
  progress += Math.random() * 15 + 5;
  if (progress >= 100) {
    progress = 100;
    clearInterval(loaderInterval);
    loaderProgress.style.width = '100%';
    setTimeout(() => {
      loader.classList.add('hidden');
      document.body.style.overflow = 'auto';
      triggerHeroAnimations();
    }, 500);
  }
  loaderProgress.style.width = progress + '%';
}, 100);

document.body.style.overflow = 'hidden';

function triggerHeroAnimations() {
  const heroRevealElements = document.querySelectorAll('.hero .reveal, .hero .reveal-left, .hero .reveal-right');
  heroRevealElements.forEach((el, i) => {
    setTimeout(() => el.classList.add('visible'), i * 120);
  });
}

// ========================
// CUSTOM CURSOR
// ========================
const cursor = document.getElementById('cursor');
const cursorFollower = document.getElementById('cursorFollower');

let mouseX = 0, mouseY = 0;
let followerX = 0, followerY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top = mouseY + 'px';
});

function animateFollower() {
  followerX += (mouseX - followerX) * 0.12;
  followerY += (mouseY - followerY) * 0.12;
  cursorFollower.style.left = followerX + 'px';
  cursorFollower.style.top = followerY + 'px';
  requestAnimationFrame(animateFollower);
}
animateFollower();

// Cursor hover effects
const hoverTargets = document.querySelectorAll('a, button, .service-card, .portfolio-item, .about-card, .skill-card');
hoverTargets.forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.transform = 'translate(-50%, -50%) scale(2)';
    cursorFollower.style.transform = 'translate(-50%, -50%) scale(1.5)';
    cursorFollower.style.opacity = '0.8';
    cursorFollower.style.borderColor = 'var(--gold-light)';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.transform = 'translate(-50%, -50%) scale(1)';
    cursorFollower.style.transform = 'translate(-50%, -50%) scale(1)';
    cursorFollower.style.opacity = '0.5';
    cursorFollower.style.borderColor = 'var(--gold)';
  });
});

// Hide cursor when leaving window
document.addEventListener('mouseleave', () => {
  cursor.style.opacity = '0';
  cursorFollower.style.opacity = '0';
});
document.addEventListener('mouseenter', () => {
  cursor.style.opacity = '1';
  cursorFollower.style.opacity = '0.5';
});

// ========================
// NAV SCROLL
// ========================
const nav = document.getElementById('nav');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
});

// ========================
// HAMBURGER / MOBILE MENU
// ========================
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  mobileMenu.classList.toggle('open');
});

document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    mobileMenu.classList.remove('open');
  });
});

// Close menu on outside click
document.addEventListener('click', (e) => {
  if (!hamburger.contains(e.target) && !mobileMenu.contains(e.target)) {
    hamburger.classList.remove('active');
    mobileMenu.classList.remove('open');
  }
});

// ========================
// SMOOTH SCROLL
// ========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const href = anchor.getAttribute('href');
    if (href === '#') return;
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ========================
// HERO ROLE TYPING EFFECT
// ========================
const roles = [
  'مصمم فوتوغرافي',
  'مطور فرونت إند',
  'صانع محتوى',
  'مصمم واجهات',
  'محترف Python'
];

const roleEl = document.getElementById('roleDynamic');
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typeSpeed = 100;

function typeRole() {
  const currentRole = roles[roleIndex];
  if (!roleEl) return;

  if (!isDeleting) {
    roleEl.textContent = currentRole.substring(0, charIndex + 1);
    charIndex++;
    if (charIndex === currentRole.length) {
      isDeleting = true;
      typeSpeed = 2000; // pause at end
    } else {
      typeSpeed = 100;
    }
  } else {
    roleEl.textContent = currentRole.substring(0, charIndex - 1);
    charIndex--;
    if (charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      typeSpeed = 400; // pause before typing
    } else {
      typeSpeed = 50;
    }
  }

  setTimeout(typeRole, typeSpeed);
}

setTimeout(typeRole, 1500);

// ========================
// INTERSECTION OBSERVER (Reveal)
// ========================
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
  // Skip hero elements (handled separately)
  if (!el.closest('.hero')) {
    revealObserver.observe(el);
  }
});

// ========================
// STATS COUNTER
// ========================
const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounters();
      statsObserver.disconnect();
    }
  });
}, { threshold: 0.5 });

const statsBar = document.querySelector('.stats-bar');
if (statsBar) statsObserver.observe(statsBar);

function animateCounters() {
  document.querySelectorAll('.stat-num').forEach(el => {
    const target = parseInt(el.dataset.target);
    let current = 0;
    const increment = target / 60;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = Math.floor(current);
    }, 25);
  });
}

// ========================
// SKILL BARS ANIMATION
// ========================
const skillsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      document.querySelectorAll('.skill-fill').forEach((bar, i) => {
        setTimeout(() => {
          bar.style.width = bar.dataset.width + '%';
        }, i * 100);
      });
      skillsObserver.disconnect();
    }
  });
}, { threshold: 0.3 });

const skillsSection = document.querySelector('.skills');
if (skillsSection) skillsObserver.observe(skillsSection);

// ========================
// PORTFOLIO FILTER
// ========================
const filterBtns = document.querySelectorAll('.filter-btn');
const portfolioItems = document.querySelectorAll('.portfolio-item');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    // Update active button
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;

    portfolioItems.forEach((item, i) => {
      const category = item.dataset.category;
      const shouldShow = filter === 'all' || category === filter;

      if (shouldShow) {
        item.classList.remove('hidden');
        item.style.transitionDelay = (i * 0.05) + 's';
      } else {
        item.classList.add('hidden');
        item.style.transitionDelay = '0s';
      }
    });
  });
});

// ========================
// PORTFOLIO HOVER PARALLAX
// ========================
portfolioItems.forEach(item => {
  item.addEventListener('mousemove', (e) => {
    const rect = item.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    item.style.transform = `scale(1.02) rotateY(${x * 5}deg) rotateX(${-y * 5}deg)`;
  });

  item.addEventListener('mouseleave', () => {
    item.style.transform = '';
    item.style.transition = 'transform 0.5s ease';
  });

  item.addEventListener('mouseenter', () => {
    item.style.transition = 'transform 0.1s ease';
  });
});

// ========================
// CONTACT FORM
// ========================
const contactForm = document.getElementById('contactForm');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const btn = contactForm.querySelector('button[type="submit"]');
    const originalHTML = btn.innerHTML;

    btn.innerHTML = '<span>جاري الإرسال...</span> <i class="fas fa-spinner fa-spin"></i>';
    btn.disabled = true;

    setTimeout(() => {
      btn.innerHTML = '<span>تم الإرسال بنجاح!</span> <i class="fas fa-check"></i>';
      btn.style.background = 'linear-gradient(135deg, #22c55e, #16a34a)';
      btn.style.boxShadow = '0 8px 30px rgba(34, 197, 94, 0.3)';

      setTimeout(() => {
        btn.innerHTML = originalHTML;
        btn.disabled = false;
        btn.style.background = '';
        btn.style.boxShadow = '';
        contactForm.reset();
      }, 3000);
    }, 1500);
  });
}

// ========================
// BACK TO TOP
// ========================
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
  if (window.scrollY > 500) {
    backToTop.classList.add('visible');
  } else {
    backToTop.classList.remove('visible');
  }
});

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ========================
// PARALLAX HERO CIRCLES
// ========================
const heroCircles = document.querySelectorAll('.hero-circle');

window.addEventListener('mousemove', (e) => {
  const x = (e.clientX / window.innerWidth - 0.5) * 30;
  const y = (e.clientY / window.innerHeight - 0.5) * 30;

  heroCircles.forEach((circle, i) => {
    const factor = (i + 1) * 0.4;
    circle.style.transform = `translate(${x * factor}px, ${y * factor}px)`;
  });
});

// ========================
// HERO IMAGE TILT
// ========================
const imageFrame = document.querySelector('.image-frame');

if (imageFrame) {
  imageFrame.addEventListener('mousemove', (e) => {
    const rect = imageFrame.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    imageFrame.style.transform = `perspective(1000px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) scale(1.02)`;
  });

  imageFrame.addEventListener('mouseleave', () => {
    imageFrame.style.transform = 'perspective(1000px) rotateY(0) rotateX(0) scale(1)';
    imageFrame.style.transition = 'transform 0.6s ease';
  });

  imageFrame.addEventListener('mouseenter', () => {
    imageFrame.style.transition = 'transform 0.1s ease';
  });
}

// ========================
// NAV ACTIVE STATE
// ========================
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) {
      link.classList.add('active');
    }
  });
});

// ========================
// REVEAL OBSERVER FOR CARDS
// ========================
const cardObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const delay = entry.target.dataset.delay || 0;
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, parseInt(delay));
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });

document.querySelectorAll('.skill-card, .about-card, .service-card').forEach(card => {
  cardObserver.observe(card);
});

// ========================
// PERFORMANCE: requestIdleCallback
// ========================
if ('requestIdleCallback' in window) {
  requestIdleCallback(() => {
    // Lazy initialization of non-critical features
    console.log('Portfolio loaded — عماد مصطفى');
  });
}

// ========================
// TOUCH SUPPORT (Mobile)
// ========================
if ('ontouchstart' in window) {
  document.body.style.cursor = 'auto';
  cursor.style.display = 'none';
  cursorFollower.style.display = 'none';
  
  // Touch swipe for portfolio filter
  let touchStartX = 0;
  const portfolioSection = document.querySelector('.portfolio');
  
  if (portfolioSection) {
    portfolioSection.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    
    portfolioSection.addEventListener('touchend', (e) => {
      const touchEndX = e.changedTouches[0].screenX;
      const diff = touchStartX - touchEndX;
      
      const activeBtnIndex = Array.from(filterBtns).findIndex(b => b.classList.contains('active'));
      
      if (Math.abs(diff) > 50) {
        let nextIndex;
        if (diff > 0) {
          nextIndex = Math.min(activeBtnIndex + 1, filterBtns.length - 1);
        } else {
          nextIndex = Math.max(activeBtnIndex - 1, 0);
        }
        filterBtns[nextIndex].click();
      }
    }, { passive: true });
  }
}
