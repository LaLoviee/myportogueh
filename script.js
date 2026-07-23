document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.querySelector(".mobile-menu-toggle");
  const mobileMenu = document.querySelector(".mobile-menu");
  const mobileLinks = document.querySelectorAll(".mobile-menu a");

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mobileMenu.classList.toggle("is-open");
      const menuIcon = menuToggle.querySelector("i");

      menuToggle.setAttribute("aria-expanded", String(isOpen));

      if (menuIcon) {
        menuIcon.className = isOpen ? "fa-solid fa-xmark" : "fa-solid fa-bars";
      }
    });
  }

  mobileLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (!mobileMenu || !menuToggle) return;
      mobileMenu.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
      const menuIcon = menuToggle.querySelector("i");
      if (menuIcon) {
        menuIcon.className = "fa-solid fa-bars";
      }
    });
  });

  const navLinks = document.querySelectorAll(".nav-menu a, .mobile-menu a");

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.forEach((navLink) => {
        navLink.removeAttribute("aria-current");
      });
      link.setAttribute("aria-current", "page");
    });
  });

  AOS.init({
    duration: 800,  
    offset: 100,   
    once: true,      
    easing: 'ease-out-cubic'
  });
});