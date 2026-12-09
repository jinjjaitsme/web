/*
 * main.js — start-up. Loads LAST, after every other script.
 */
(() => {
  const { $$, toast, selectMission } = window.Fieldnotes;

  // Start on the first mission
  selectMission(0);
  // If a resume PDF has not been added yet, keep the download control visible and explain the one-file setup.
  $$('a[download="Wei-Xian-Resume.pdf"]').forEach((a) =>
    a.addEventListener("click", () => {
      toast("ADD YOUR PDF AS resume.pdf BESIDE THIS HTML FILE");
    }),
  );
})();
