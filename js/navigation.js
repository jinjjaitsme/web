/*
 * navigation.js — mobile menu, smooth scroll buttons and the route picker.
 */
(() => {
  const { $, $$, state, toast, reducedMotion } = window.Fieldnotes;

  const menu = $("#mainNav"),
    menuToggle = $("#menuToggle");
  menuToggle.addEventListener("click", () => {
    const open = menu.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute(
      "aria-label",
      open ? "Close navigation" : "Open navigation",
    );
  });
  $$("#mainNav a").forEach((a) =>
    a.addEventListener("click", () => {
      menu.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
    }),
  );
  $$("[data-scroll]").forEach((b) =>
    b.addEventListener("click", () =>
      document
        .getElementById(b.dataset.scroll)
        .scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth" }),
    ),
  );
  const routeMessages = {
    builder:
      "Builder route selected. Start in the Field Lab, then test a few assumptions in the missions.",
    ideas:
      "Ideas route selected. The Field Lab is where the open questions live.",
    human:
      "Human route selected. The dossier is the destination—three short missions unlock it.",
  };
  $$("[data-route]").forEach((b) =>
    b.addEventListener("click", () => {
      state.route = b.dataset.route;
      $$("[data-route]").forEach((x) =>
        x.classList.toggle("selected", x === b),
      );
      toast(routeMessages[state.route]);
      setTimeout(
        () =>
          $("#projects").scrollIntoView({
            behavior: reducedMotion() ? "auto" : "smooth",
          }),
        230,
      );
    }),
  );
})();
