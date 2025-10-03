// Typing effect with multiple texts + colors + fade + dynamic cursor
const texts = [
  { text: "Welcome to the VDO Kitchen", color: "#dc2626" },  // red
  { text: "Video Editing", color: "#2563eb" },                // blue
  { text: "Graphic Design", color: "#16a34a" },            // green
  { text: "Content Creation", color: "#eab308" }              // yellow
];

const typingElement = document.getElementById("typing-text");
let textIndex = 0;
let charIndex = 0;
let forward = true;

function typeEffect() {
  const current = texts[textIndex];

  // Change word color + cursor color
  typingElement.style.setProperty("--cursor-color", current.color);
  typingElement.style.color = current.color;

  if (forward) {
    typingElement.textContent = current.text.slice(0, charIndex++);
    if (charIndex > current.text.length) {
      forward = false;
      setTimeout(typeEffect, 2000); // pause before fade
      return;
    }
  } else {
    // Instead of deleting one by one, fade out
    typingElement.classList.add("fade-out");
    setTimeout(() => {
      typingElement.textContent = "";
      typingElement.classList.remove("fade-out");
      forward = true;
      charIndex = 0;
      textIndex = (textIndex + 1) % texts.length; // next word
      typeEffect();
    }, 800); // fade duration
    return;
  }

  setTimeout(typeEffect, 120); // typing speed
}

typeEffect();

// Smooth scrolling for nav links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({
      behavior: 'smooth'
    });
  });
});

// Navbar scroll effect
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.classList.add("bg-blue-300", "shadow-lg");
    navbar.classList.remove("bg-transparent");
  } else {
    navbar.classList.remove("bg-blue-300", "shadow-lg");
    navbar.classList.add("bg-transparent");
  }
});

// Mobile menu toggle
const menuBtn = document.getElementById("menu-btn");
const mobileMenu = document.getElementById("mobile-menu");

menuBtn.addEventListener("click", () => {
  mobileMenu.classList.toggle("hidden");
});
