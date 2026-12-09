/*
 * utils.js — shared helpers and game state.
 * Loads FIRST. Everything else reads these from window.Fieldnotes.
 * (Plain scripts, not ES modules, so the site still opens by double-clicking index.html.)
 */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const state = {
    route: null,
    mission: 0,
    completed: new Set(),
    artifacts: new Set(),
    allocation: { focus: 4, recovery: 4, connection: 2 },
  };
  const missionNames = [
    "The Trust Route",
    "The Energy Budget",
    "The Living Room",
  ];
  function reducedMotion() {
    return matchMedia("(prefers-reduced-motion: reduce)").matches;
  }
  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => t.classList.remove("show"), 2200);
  }

  // Share with the other scripts
  window.Fieldnotes = { $, $$, state, missionNames, reducedMotion, toast };
})();
