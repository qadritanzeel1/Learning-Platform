const title = document.getElementById("domainTitle");
const container = document.getElementById("domainCourses");

const selectedDomain = localStorage.getItem("selectedDomain");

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

// --------------------
// DOMAIN → COURSES DATA (WITH IMAGES)
// --------------------
const data = {
  sde: {
    title: "Software Development Engineering",
    courses: [
      {
        name: "Frontend Development",
        img: "https://images.unsplash.com/photo-1587620962725-abab7fe55159",
      },
      {
        name: "Backend Development",
        img: "https://images.unsplash.com/photo-1627398242454-45a1465c2479",
      },
      {
        name: "Data Structures & Algorithms",
        img: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4",
      },
      {
        name: "Full Stack Development",
        img: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
      },
    ],
  },

  ds: {
    title: "Data Science & AI-ML",
    courses: [
      {
        name: "Python for Data Science",
        img: "https://images.unsplash.com/photo-1526378722484-cc5c5104f39a",
      },
      {
        name: "Machine Learning",
        img: "https://images.unsplash.com/photo-1677442136019-21780ecad995",
      },
    ],
  },

  analytics: {
    title: "Analytics and AI",
    courses: [
      {
        name: "Data Analytics",
        img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71",
      },
      {
        name: "Business Analytics",
        img: "https://images.unsplash.com/photo-1556761175-4b46a572b786",
      },
    ],
  },

  product: {
    title: "Product Management with AI",
    courses: [
      {
        name: "Product Fundamentals",
        img: "https://images.unsplash.com/photo-1556761175-4b46a572b786",
      },
      {
        name: "AI for Product Managers",
        img: "https://images.unsplash.com/photo-1677442136019-21780ecad995",
      },
    ],
  },
};

// --------------------
// SAFETY CHECK
// --------------------
if (!selectedDomain || !data[selectedDomain]) {
  window.location.href = "./courses.html";
}

// --------------------
// LOCAL STORAGE HELPERS
// --------------------
function getEnrolledCourses() {
  return JSON.parse(localStorage.getItem("enrolledCourses")) || [];
}

function isAlreadyEnrolled(courseName) {
  return getEnrolledCourses().some(
    (c) => c.courseName === courseName
  );
}

function saveCourse(domain, courseName) {
  const enrolled = getEnrolledCourses();
  enrolled.push({ domain, courseName });
  localStorage.setItem("enrolledCourses", JSON.stringify(enrolled));
}

// --------------------
// RENDER COURSES
// --------------------
const domain = data[selectedDomain];
title.innerText = domain.title;

domain.courses.forEach((course, index) => {
  const enrolled = isAlreadyEnrolled(course.name);

  const card = document.createElement("div");
  card.className = "domain-card";
  card.style.opacity = "0";
  card.style.transform = "translateY(40px) scale(0.95)";

  card.innerHTML = `
    <img src="${course.img}" alt="${course.name}" />
    <div class="info">
      <h3>${course.name}</h3>
    </div>
    <button ${enrolled ? "disabled" : ""}>
      ${enrolled ? "Enrolled ✅" : "Enroll"}
    </button>
  `;

  const button = card.querySelector("button");

  button.addEventListener("click", () => {
    if (!enrolled) {
      button.style.transform = "scale(0.95)";
      setTimeout(() => {
        saveCourse(domain.title, course.name);
        button.innerText = "Enrolled ✅";
        button.disabled = true;
        button.style.transform = "scale(1)";
        
        // Add success animation
        card.style.animation = "successPulse 0.6s ease-out";
        setTimeout(() => {
          card.style.animation = "";
        }, 600);
      }, 150);
    }
  });

  container.appendChild(card);

  // Animate card in with stagger
  setTimeout(() => {
    card.style.transition = "all 0.6s cubic-bezier(0.4, 0, 0.2, 1)";
    card.style.opacity = "1";
    card.style.transform = "translateY(0) scale(1)";
  }, index * 150);
});

// Add success pulse animation
const style = document.createElement('style');
style.textContent = `
  @keyframes successPulse {
    0%, 100% { transform: scale(1); }
    50% { transform: scale(1.05); }
  }
`;
document.head.appendChild(style);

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
