const coursesContainer = document.getElementById("courses");
const loader = document.getElementById("loader");

// DOMAIN DATA
const domains = [
  {
    id: "sde",
    title: "Software Development Engineering",
    courses: 10,
    image: "https://cdn-icons-png.flaticon.com/512/1055/1055687.png",
  },
  {
    id: "ds",
    title: "Data Science & AI-ML",
    courses: 14,
    image: "https://cdn-icons-png.flaticon.com/512/2103/2103633.png",
  },
  {
    id: "analytics",
    title: "Analytics and AI",
    courses: 6,
    image: "https://cdn-icons-png.flaticon.com/512/1828/1828884.png",
  },
  {
    id: "product",
    title: "Product Management with AI",
    courses: 6,
    image: "https://cdn-icons-png.flaticon.com/512/2920/2920210.png",
  },
];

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

// Fake loading with animation
setTimeout(() => {
  loader.style.opacity = "0";
  loader.style.transform = "translateY(-20px)";
  setTimeout(() => {
    loader.style.display = "none";
    displayDomains();
  }, 300);
}, 800);

function displayDomains() {
  domains.forEach((domain, index) => {
    setTimeout(() => {
      const card = document.createElement("div");
      card.className = "course-card";
      card.style.opacity = "0";
      card.style.transform = "translateY(40px) scale(0.95)";

      card.innerHTML = `
        <img src="${domain.image}" alt="${domain.title}" />
        <div class="course-info">
          <h3>${domain.title}</h3>
          <p>${domain.courses} Courses</p>
        </div>
      `;

      card.addEventListener("click", () => {
        card.style.transform = "scale(0.95)";
        setTimeout(() => {
          localStorage.setItem("selectedDomain", domain.id);
          window.location.href = "domain-courses.html";
        }, 150);
      });

      coursesContainer.appendChild(card);

      // Animate card in
      setTimeout(() => {
        card.style.transition = "all 0.6s cubic-bezier(0.4, 0, 0.2, 1)";
        card.style.opacity = "1";
        card.style.transform = "translateY(0) scale(1)";
      }, 50);
    }, index * 100);
  });
}

// Intersection Observer for scroll animations
const cardObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0) scale(1)";
    }
  });
}, {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px"
});

// Mobile menu toggle
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
    menuToggle.style.transform = navLinks.classList.contains("active") 
      ? "rotate(90deg)" 
      : "rotate(0deg)";
  });

  navLinks.addEventListener("click", (e) => {
    if (e.target.tagName === "A") {
      navLinks.classList.remove("active");
      menuToggle.style.transform = "rotate(0deg)";
    }
  });

  document.addEventListener("click", (e) => {
    if (!navLinks.contains(e.target) && !menuToggle.contains(e.target)) {
      navLinks.classList.remove("active");
      menuToggle.style.transform = "rotate(0deg)";
    }
  });
}
