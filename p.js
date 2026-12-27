// Set current year in footer
document.getElementById("year").textContent = new Date().getFullYear();

// Mobile navigation toggle
const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

if (menuBtn && navMenu) {
  menuBtn.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(isOpen));
  });

  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });
}

// Highlight active nav link on scroll
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {
  const scrollPos = window.scrollY + 120;
  sections.forEach((sec) => {
    const top = sec.offsetTop;
    const height = sec.offsetHeight;
    const id = sec.getAttribute("id");
    if (scrollPos >= top && scrollPos < top + height) {
      navLinks.forEach((a) => {
        a.classList.toggle("active", a.getAttribute("href") === `#${id}`);
      });
    }
  });
});

// Show clean placeholder if a local image file is missing
function markMissing(img) {
  const box = img.closest(".img-box, .profile");
  if (box) {
    box.classList.add("is-missing");
  }
}

document.querySelectorAll(".img-box img, .profile img").forEach((img) => {
  img.addEventListener("error", () => markMissing(img));
  if (
    img.complete &&
    img.naturalWidth === 0 &&
    img.getAttribute("loading") !== "lazy"
  ) {
    markMissing(img);
  }
});