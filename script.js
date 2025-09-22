// Ambil elemen
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");
const themeToggle = document.getElementById("themeToggle");
const body = document.body;

// Toggle menu responsive
hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Toggle Dark/Light mode
themeToggle.addEventListener("click", () => {
  body.classList.toggle("dark-mode");

  // Ganti icon 🌙 ↔ ☀️
  if (body.classList.contains("dark-mode")) {
    themeToggle.textContent = "☀️";
  } else {
    themeToggle.textContent = "🌙";
  }
});
