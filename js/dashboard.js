const courseList = document.getElementById("courseList");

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

// Read enrolled courses
const enrolledCourses =
  JSON.parse(localStorage.getItem("enrolledCourses")) || [];

// Empty state
if (enrolledCourses.length === 0) {
  courseList.innerHTML = `
    <div class="empty">
      <h3>No courses enrolled yet</h3>
      <p>Go to Courses and start learning 🚀</p>
    </div>
  `;
} else {
  enrolledCourses.forEach((course, index) => {
    const progress = Math.floor(Math.random() * 70) + 20; // fake progress

    const card = document.createElement("div");
    card.className = "course-card";
    card.style.opacity = "0";
    card.style.transform = "translateY(40px) scale(0.95)";

    card.innerHTML = `
      <h3>${course.courseName}</h3>
      <p>${course.domain}</p>

      <div class="progress">
        <div class="progress-bar" style="width: 0%"></div>
      </div>

      <small>Progress: <span class="progress-text">0</span>%</small>
    `;

    courseList.appendChild(card);

    // Animate card in with stagger
    setTimeout(() => {
      card.style.transition = "all 0.6s cubic-bezier(0.4, 0, 0.2, 1)";
      card.style.opacity = "1";
      card.style.transform = "translateY(0) scale(1)";
      
      // Animate progress bar
      const progressBar = card.querySelector(".progress-bar");
      const progressText = card.querySelector(".progress-text");
      
      setTimeout(() => {
        let currentProgress = 0;
        const interval = setInterval(() => {
          currentProgress += 2;
          if (currentProgress >= progress) {
            currentProgress = progress;
            clearInterval(interval);
          }
          progressBar.style.width = currentProgress + "%";
          progressText.textContent = currentProgress;
        }, 30);
      }, 300);
    }, index * 150);
  });
}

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
