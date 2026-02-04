
// Burger Menu Functionality (Optional placeholder if needed in future)
const burger = document.querySelector(".burger-menu");
const ul = document.querySelector("nav ul");

if (burger) {
  burger.addEventListener("click", () => {
    ul.classList.toggle("show");
  });
}

// Background Image Slider Logic
const slides = document.querySelectorAll(".slide");
const intervalTime = 3000; // 3 seconds

let slideInterval;

const nextSlide = () => {
  // Find currently active slide
  const current = document.querySelector(".slide.active");
  // If no active slide (safety), default to first
  if (!current) {
    if (slides.length > 0) slides[0].classList.add("active");
    return;
  }

  // Remove active class (will move to default position 100% if not handled, but we want it to exit left)
  current.classList.remove("active");
  current.classList.add("exit");

  // Calculate next slide
  let next = current.nextElementSibling;
  
  // Use indices for robustness
  let currentIndex = Array.from(slides).indexOf(current);
  let nextIndex = (currentIndex + 1) % slides.length;
  let nextSlide = slides[nextIndex];

  // Add active to next slide (comes in from right to center)
  nextSlide.classList.add("active");

  // Reset the 'exited' slide after transition completes
  setTimeout(() => {
    current.classList.remove("exit");
    // Disable transition temporarily to jump back to start position (right) without animation
    current.style.transition = "none";

    // Trigger reflow to apply the style change
    void current.offsetWidth;

    // Re-enable transition
    current.style.transition = "";
  }, 1000); // 1000ms matches the CSS transition duration
};

// Start the slider
if (slides.length > 0) {
  slideInterval = setInterval(nextSlide, intervalTime);
}

// scroll to top functionality
const scrollUp = document.querySelector("#scroll-up");

if (scrollUp) {
  scrollUp.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth",
    });
  });
}

// Close hamburger menu when a link is clicked
const navLink = document.querySelectorAll(".nav-link");

navLink.forEach((link) =>
  link.addEventListener("click", () => {
    if (ul) ul.classList.remove("show");
  })
);

// Theme Toggle Functionality
const themeToggle = document.getElementById("theme-toggle");
const themeIcon = document.querySelector(".theme-icon");
const body = document.body;

// Check for saved theme preference or system preference
const savedTheme = localStorage.getItem("theme");
const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

if (savedTheme === "dark" || (!savedTheme && systemPrefersDark)) {
  body.classList.add("dark-mode");
  if(themeIcon) themeIcon.setAttribute("name", "sunny-outline");
}

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    body.classList.toggle("dark-mode");
    
    if (body.classList.contains("dark-mode")) {
      if(themeIcon) themeIcon.setAttribute("name", "sunny-outline");
      localStorage.setItem("theme", "dark");
    } else {
      if(themeIcon) themeIcon.setAttribute("name", "moon-outline");
      localStorage.setItem("theme", "light");
    }
  });
}