// ===== Dark/Light Theme Toggle =====
const themeToggleBtn = document.getElementById("themeToggle");
const rootElement = document.documentElement;

// Load saved theme from localStorage
const savedTheme = localStorage.getItem("theme");
if (savedTheme) {
  document.body.classList.toggle("dark-theme", savedTheme === "dark");
  updateThemeIcon(savedTheme);
}

themeToggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-theme");
  const isDark = document.body.classList.contains("dark-theme");
  localStorage.setItem("theme", isDark ? "dark" : "light");
  updateThemeIcon(isDark ? "dark" : "light");
});

// Update icon based on theme
function updateThemeIcon(theme) {
  const icon = themeToggleBtn.querySelector("i");
  if (theme === "dark") {
    icon.classList.remove("fa-moon");
    icon.classList.add("fa-sun");
  } else {
    icon.classList.remove("fa-sun");
    icon.classList.add("fa-moon");
  }
}

// ===== Smooth Scroll for Nav Links =====
document.querySelectorAll('.nav__link, .btn[href^="#"]').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const targetId = this.getAttribute('href').slice(1);
    const targetSection = document.getElementById(targetId);
    if (targetSection) {
      window.scrollTo({
        top: targetSection.offsetTop - 0, // Adjust for fixed header
        behavior: 'smooth'
      });
    }
  });
});

// ===== Auto-update Year in Footer =====
document.getElementById("year").textContent = new Date().getFullYear();


