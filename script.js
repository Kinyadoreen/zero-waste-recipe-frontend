document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("year").textContent = new Date().getFullYear();
});

function toggleDetails(id) {
  const el = document.getElementById(id);
  el.classList.toggle("hidden");
}
