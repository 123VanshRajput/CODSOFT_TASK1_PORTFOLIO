import { initNavigation } from "./navigation.js";
import { initRevealAnimations } from "./animations.js";
import { initScrollEffects } from "./scroll.js";
import { initTheme } from "./theme.js";
import { initContactForm } from "./contact.js";

document.documentElement.classList.add("js");

const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initNavigation();
  initRevealAnimations();
  initScrollEffects();
  initContactForm();
});
