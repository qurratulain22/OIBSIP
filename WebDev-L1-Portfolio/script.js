
/* =========================================
   QURRAT PORTFOLIO
   Interactions & Animations
========================================= */

// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const navigationLinks = document.querySelectorAll(".nav-links a");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");

  menuToggle.classList.toggle("open", isOpen);
  menuToggle.setAttribute("aria-expanded", isOpen);
});

// CLOSE MENU AFTER CLICKING A LINK

navigationLinks.forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// SCROLL REVEAL ANIMATIONS

const revealElements = document.querySelectorAll(
  ".section-top, .about-heading, .about-content, .about-bottom, " +
  ".projects-heading, .project-card, .skill-card, " +
  ".contact-left, .contact-right"
);

revealElements.forEach(element => {
  element.classList.add("reveal");
});

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.12
  }
);

revealElements.forEach(element => {
  revealObserver.observe(element);
});

// ACTIVE NAVIGATION LINK

const sections = document.querySelectorAll(
  "#home, #about, #projects, #skills, #contact"
);

const sectionObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const currentId = entry.target.getAttribute("id");

        navigationLinks.forEach(link => {
          link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${currentId}`
          );
        });
      }
    });
  },
  {
    rootMargin: "-30% 0px -60% 0px"
  }
);

sections.forEach(section => {
  sectionObserver.observe(section);
});

// AUTOMATIC COPYRIGHT YEAR

document.getElementById("year").textContent =
  new Date().getFullYear();

// NAVBAR SCROLL EFFECT

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.style.background = "rgba(17, 16, 19, 0.96)";
    navbar.style.boxShadow = "0 5px 30px rgba(0,0,0,0.2)";
  } else {
    navbar.style.background = "rgba(17, 16, 19, 0.82)";
    navbar.style.boxShadow = "none";
  }
});