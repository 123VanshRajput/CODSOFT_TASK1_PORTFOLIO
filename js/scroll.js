export function initScrollEffects() {
  const progressBar = document.getElementById("progress");
  const toTopBtn = document.getElementById("to-top");

  const updateProgress = () => {
    const scrollTop = window.scrollY;
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
    if (progressBar) progressBar.style.width = `${progress}%`;
  };

  const onScroll = () => {
    updateProgress();

    if (toTopBtn) {
      toTopBtn.classList.toggle("is-visible", window.scrollY > 500);
    }
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (toTopBtn) {
    toTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
}
