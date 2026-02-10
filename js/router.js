const app = document.getElementById("app");

function loadPage(page) {
  if (page === "courses") {
    window.location.href = "./pages/courses.html";
  } 
  else if (page === "login") {
    window.location.href = "./pages/login.html";
  } 
  else if (page === "dashboard") {
    window.location.href = "./pages/dashboard.html";
  }
  else {
    window.location.href = "index.html";
  }
}

document.addEventListener("click", function (e) {
  if (e.target.dataset.link) {
    e.preventDefault();
    loadPage(e.target.dataset.link);
  }
});
