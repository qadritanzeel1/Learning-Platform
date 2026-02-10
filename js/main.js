// Navbar scroll effect
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset;
  
  if (currentScroll > 100) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  
  lastScroll = currentScroll;
});

// HERO LOAD ANIMATION
window.addEventListener("load", () => {
  document.querySelector(".hero")?.classList.add("loaded");
  
  // Animate hero elements sequentially
  const heroTitle = document.querySelector(".hero-title");
  const heroText = document.querySelector(".hero-text");
  const heroBtn = document.querySelector(".hero-btn");
  
  if (heroTitle) {
    setTimeout(() => {
      heroTitle.style.animation = "heroTitleAnimation 1s cubic-bezier(0.4, 0, 0.2, 1) forwards";
    }, 300);
  }
  
  if (heroText) {
    setTimeout(() => {
      heroText.style.animation = "heroTextAnimation 1s cubic-bezier(0.4, 0, 0.2, 1) forwards";
    }, 600);
  }
  
  if (heroBtn) {
    setTimeout(() => {
      heroBtn.style.animation = "heroBtnAnimation 1s cubic-bezier(0.4, 0, 0.2, 1) forwards";
    }, 900);
  }
});

// Advanced SCROLL REVEAL ANIMATION with Intersection Observer
const reveals = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("active");
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.1,
  rootMargin: "0px 0px -100px 0px"
});

reveals.forEach((reveal) => {
  revealObserver.observe(reveal);
});

// Parallax effect for hero section
window.addEventListener('scroll', () => {
  const scrolled = window.pageYOffset;
  const hero = document.querySelector('.hero');
  
  if (hero && scrolled < window.innerHeight) {
    hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    hero.style.opacity = 1 - (scrolled / window.innerHeight) * 0.5;
  }
});

// Explore button navigation with animation
const exploreBtn = document.getElementById("exploreBtn");
if (exploreBtn) {
  exploreBtn.addEventListener("click", (e) => {
    e.target.style.transform = "scale(0.95)";
    setTimeout(() => {
      window.location.href = "./pages/courses.html";
    }, 150);
  });
  
  // Add ripple effect
  exploreBtn.addEventListener('click', function(e) {
    const ripple = document.createElement('span');
    const rect = this.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.classList.add('ripple');
    
    this.appendChild(ripple);
    
    setTimeout(() => {
      ripple.remove();
    }, 600);
  });
}

// Mobile menu toggle with animation
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
    menuToggle.style.transform = navLinks.classList.contains("active") 
      ? "rotate(90deg)" 
      : "rotate(0deg)";
  });

  // Close menu when clicking on a link
  navLinks.addEventListener("click", (e) => {
    if (e.target.tagName === "A") {
      navLinks.classList.remove("active");
      menuToggle.style.transform = "rotate(0deg)";
    }
  });

  // Close menu when clicking outside
  document.addEventListener("click", (e) => {
    if (!navLinks.contains(e.target) && !menuToggle.contains(e.target)) {
      navLinks.classList.remove("active");
      menuToggle.style.transform = "rotate(0deg)";
    }
  });
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// Add ripple effect CSS dynamically
const style = document.createElement('style');
style.textContent = `
  .hero-btn {
    position: relative;
    overflow: hidden;
  }
  
  .ripple {
    position: absolute;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.6);
    transform: scale(0);
    animation: ripple-animation 0.6s ease-out;
    pointer-events: none;
  }
  
  @keyframes ripple-animation {
    to {
      transform: scale(4);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);
