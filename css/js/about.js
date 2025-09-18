// Simple fade-in effect on scroll
const aboutSection = document.querySelector(".about");

window.addEventListener("scroll", () => {
  const sectionPos = aboutSection.getBoundingClientRect().top;
  const screenPos = window.innerHeight / 1.3;

  if (sectionPos < screenPos) {
    aboutSection.style.opacity = "1";
    aboutSection.style.transform = "translateY(0)";
    aboutSection.style.transition = "all 1s ease";
  }
});
