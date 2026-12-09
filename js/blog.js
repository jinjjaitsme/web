/*
 * blog.js — the small bits of behaviour the blog pages need.
 * Standalone on purpose: blog pages don't load the game scripts.
 *   1. Mobile menu button
 *   2. Reading time (counted from the article text)
 *   3. Reading-progress bar
 */
(() => {
  // ---- 1. Mobile menu (same behaviour as the home page) ----
  const menu = document.querySelector("#mainNav");
  const menuButton = document.querySelector("#menuToggle");
  if (menu && menuButton) {
    const setMenu = (open) => {
      menu.classList.toggle("open", open);
      menuButton.setAttribute("aria-expanded", String(open));
      menuButton.setAttribute(
        "aria-label",
        open ? "Close navigation" : "Open navigation",
      );
    };
    menuButton.addEventListener("click", () =>
      setMenu(!menu.classList.contains("open")),
    );
    menu
      .querySelectorAll("a")
      .forEach((link) => link.addEventListener("click", () => setMenu(false)));
  }

  const body = document.querySelector(".post-body");
  if (!body) return; // the rest only applies to article pages

  // ---- 2. Reading time (about 200 words a minute) ----
  const label = document.querySelector("[data-reading-time]");
  if (label) {
    const words = body.textContent.trim().split(/\s+/).length;
    const minutes = Math.max(1, Math.round(words / 200));
    label.textContent = minutes + " MIN READ";
  }

  // ---- 3. Reading-progress bar ----
  const bar = document.querySelector(".read-progress");
  if (bar) {
    let waiting = false;
    const update = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      const done = total > 0 ? Math.min(1, window.scrollY / total) : 0;
      bar.style.transform = "scaleX(" + done + ")";
      waiting = false;
    };
    window.addEventListener(
      "scroll",
      () => {
        if (!waiting) {
          waiting = true;
          requestAnimationFrame(update);
        }
      },
      { passive: true },
    );
    update();
  }
})();
