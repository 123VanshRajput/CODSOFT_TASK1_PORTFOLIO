export function initNavigation() {
  const navToggle = document.getElementById("nav-toggle");
  const navIcon = navToggle?.querySelector("i");
  const navList = document.getElementById("nav-list");
  const header = document.querySelector("header");
  const links = document.querySelectorAll(".nav-links .nav-link");

  if (!navToggle || !navList) return;

  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  const activePage = currentPage === "project-vu-pitara.html" ? "projects.html" : currentPage;
  links.forEach((link) => {
    const isCurrent = link.getAttribute("href") === activePage;
    link.classList.toggle("active", isCurrent);
    if (isCurrent) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });

  navToggle.addEventListener("click", () => {
    const isOpen = navList.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    navIcon?.classList.toggle("fa-xmark", isOpen);
    navIcon?.classList.toggle("fa-bars", !isOpen);
  });

  const closeMenu = () => {
    navList.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open navigation");
    navIcon?.classList.remove("fa-xmark");
    navIcon?.classList.add("fa-bars");
  };

  navList.addEventListener("click", (event) => {
    if (event.target.closest(".nav-link")) {
      closeMenu();
    }
  });

  document.addEventListener("click", (event) => {
    if (!navList.contains(event.target) && !navToggle.contains(event.target)) {
      closeMenu();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navList.classList.contains("is-open")) {
      closeMenu();
      navToggle.focus();
    }
  });

  const toggleHeaderState = () => {
    if (header) {
      header.classList.toggle("scrolled", window.scrollY > 20);
    }
  };

  window.addEventListener("scroll", toggleHeaderState, { passive: true });
  toggleHeaderState();
}
