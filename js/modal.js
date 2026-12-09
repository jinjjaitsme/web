/*
 * modal.js — the "open thread" dialog (content, open, close, Escape key).
 */
(() => {
  const { $, $$ } = window.Fieldnotes;

  const modalData = {
    systems: {
      title: "Technology deserving of trust.",
      text: "The computer science questions I keep returning to are practical: how do systems fail, who carries the risk, and how can security become understandable rather than invisible? This is an exploration area—not a claim that I have already shipped a security product.",
      prompts: [
        "Threat modelling and safer defaults",
        "Human-centred security and usable privacy",
        "Small prototypes that make risk visible",
      ],
    },
    health: {
      title: "Health without the performance theatre.",
      text: "I care about health as a long-term practice, not a temporary project or a productivity hack. The interesting challenge is helping people protect their energy while still pursuing ambitious goals.",
      prompts: [
        "Recovery as part of performance",
        "Sustainable habits instead of intensity cycles",
        "Designing around real human capacity",
      ],
    },
    culture: {
      title: "Culture you can step inside.",
      text: "A digital heritage experience could make a Peranakan house explorable: not just a 3D shell, but a place where architecture, objects, oral histories and everyday rituals connect. This is a concept direction under exploration.",
      prompts: [
        "An explorable house with meaningful hotspots",
        "Objects linked to stories and context",
        "Respectful interpretation, not a decorative theme",
      ],
    },
  };
  function openModal(key) {
    const d = modalData[key];
    if (!d) return;
    $("#modalTitle").textContent = d.title;
    $("#modalText").textContent = d.text;
    $("#modalPrompts").innerHTML = d.prompts
      .map((x) => `<div>${escapeHtml(x)}</div>`)
      .join("");
    $("#threadModal").classList.add("open");
    $("#modalClose").focus();
  }
  function escapeHtml(s) {
    return s.replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );
  }
  $$("[data-open]").forEach((b) =>
    b.addEventListener("click", () => openModal(b.dataset.open)),
  );
  $("#modalClose").addEventListener("click", () =>
    $("#threadModal").classList.remove("open"),
  );
  $("#threadModal").addEventListener("click", (e) => {
    if (e.target.id === "threadModal")
      $("#threadModal").classList.remove("open");
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") $("#threadModal").classList.remove("open");
  });
})();
