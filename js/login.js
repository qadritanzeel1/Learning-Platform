const loginBtn = document.getElementById("loginBtn");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");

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

// Add focus animations to inputs
[usernameInput, passwordInput].forEach(input => {
  input.addEventListener('focus', function() {
    this.parentElement.classList.add('focused');
  });
  
  input.addEventListener('blur', function() {
    if (!this.value) {
      this.parentElement.classList.remove('focused');
    }
  });
});

loginBtn.addEventListener("click", () => {
  const username = usernameInput.value.trim();
  const password = passwordInput.value.trim();

  if (!username || !password) {
    // Shake animation for error
    loginBtn.style.animation = "shake 0.5s ease-in-out";
    setTimeout(() => {
      loginBtn.style.animation = "";
    }, 500);
    
    // Show error message
    let errorMsg = document.querySelector('.error-message');
    if (!errorMsg) {
      errorMsg = document.createElement('div');
      errorMsg.className = 'error-message';
      errorMsg.style.cssText = `
        color: #ef4444;
        font-size: 14px;
        margin-top: 8px;
        text-align: center;
        animation: fadeInUp 0.3s ease-out;
      `;
      loginBtn.parentElement.appendChild(errorMsg);
    }
    errorMsg.textContent = "Please fill all fields";
    
    setTimeout(() => {
      errorMsg.remove();
    }, 3000);
    return;
  }

  // Loading state
  loginBtn.style.opacity = "0.7";
  loginBtn.style.pointerEvents = "none";
  loginBtn.textContent = "Logging in...";

  // Fake login success with animation
  setTimeout(() => {
    loginBtn.style.transform = "scale(0.95)";
    
    setTimeout(() => {
      const user = {
        username: username,
        loginTime: new Date().toISOString(),
      };

      localStorage.setItem("user", JSON.stringify(user));

      // Success animation
      loginBtn.style.background = "linear-gradient(135deg, #10b981 0%, #059669 100%)";
      loginBtn.textContent = "✓ Success!";
      
      setTimeout(() => {
        window.location.href = "./dashboard.html";
      }, 500);
    }, 150);
  }, 800);
});

// Add shake animation
const style = document.createElement('style');
style.textContent = `
  @keyframes shake {
    0%, 100% { transform: translateX(0); }
    25% { transform: translateX(-10px); }
    75% { transform: translateX(10px); }
  }
  
  @keyframes fadeInUp {
    from {
      opacity: 0;
      transform: translateY(10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;
document.head.appendChild(style);

// Enter key to submit
[usernameInput, passwordInput].forEach(input => {
  input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      loginBtn.click();
    }
  });
});
