console.log("Portfolio Loaded Successfully");
const toggleBtn = document.getElementById("themeToggle");

toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-theme");

  // save preference
  const isDark = document.body.classList.contains("dark-theme");
  localStorage.setItem("theme", isDark ? "dark" : "light");
});

// load saved theme
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark-theme");
}
