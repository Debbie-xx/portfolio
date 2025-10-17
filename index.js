const sun = document.getElementById("sun");
const bodyElement = document.body;

sun.addEventListener("click", () => {
  bodyElement.classList.toggle("dark-mode");
});
