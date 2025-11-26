// script.js

document.addEventListener("DOMContentLoaded", function () {
  console.log("Website scripts loaded.");

  // Update footer year
  var yearSpan = document.getElementById("current-year");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // Back to top button behavior
  var backToTopBtn = document.getElementById("back-to-top");
  window.addEventListener("scroll", function () {
    if (!backToTopBtn) return;
    if (window.scrollY > 250) {
      backToTopBtn.style.display = "flex";
    } else {
      backToTopBtn.style.display = "none";
    }
  });

  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // Theme toggle
  var themeToggleBtn = document.getElementById("theme-toggle");
  var body = document.body;

  // Load saved theme if available
  var savedTheme = window.localStorage.getItem("theme");
  if (savedTheme === "dark") {
    body.classList.remove("theme-light");
    body.classList.add("theme-dark");
    if (themeToggleBtn) {
      themeToggleBtn.textContent = "🌙";
    }
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", function () {
      if (body.classList.contains("theme-dark")) {
        body.classList.remove("theme-dark");
        body.classList.add("theme-light");
        themeToggleBtn.textContent = "☀️";
        window.localStorage.setItem("theme", "light");
      } else {
        body.classList.remove("theme-light");
        body.classList.add("theme-dark");
        themeToggleBtn.textContent = "🌙";
        window.localStorage.setItem("theme", "dark");
      }
    });
  }
});
// End of script.js