/*
 * missions.js — the three missions, progress/score, and the dossier unlock.
 */
(() => {
  const { $, $$, state, missionNames, toast, reducedMotion } =
    window.Fieldnotes;

  const missionMarkup = [
    `<div class="mission-topline"><span class="mission-tag">01 / CYBERSECURITY</span><span>TIME: YOURS TO SPEND</span></div><h3>Find a route that deserves your trust.</h3><p>A sensitive message needs to travel from START to TARGET. One relay has been compromised. Choose the route that avoids it.</p><div class="route-map" aria-label="Network route diagram"><svg viewBox="0 0 640 180" preserveAspectRatio="none"><path class="pathline" d="M65 90 190 40 320 90 455 40 575 90M65 90 190 140 320 90 455 140 575 90M190 40 455 140M190 140 455 40"/><path class="bad" d="M65 90 190 140 320 90"/></svg><button class="route-node start" style="left:10%;top:50%" disabled>S</button><button class="route-node" style="left:30%;top:22%" disabled>B</button><button class="route-node compromised" style="left:30%;top:78%" disabled>X</button><button class="route-node" style="left:50%;top:50%" disabled>C</button><button class="route-node" style="left:71%;top:22%" disabled>D</button><button class="route-node" style="left:71%;top:78%" disabled>E</button><button class="route-node finish" style="left:90%;top:50%" disabled>T</button></div><div class="route-choices"><button class="route-choice" data-path="safe">S → B → C → D → T<small>Protected relays / encrypted channel</small></button><button class="route-choice" data-path="bad">S → X → C → D → T<small>Fast route / compromised relay</small></button><button class="route-choice" data-path="weak">S → B → E → T<small>Unknown endpoint / weak verification</small></button></div><div class="feedback" id="missionFeedback">Choose a route. The safest path is not always the shortest-looking one.</div><div class="mission-complete" id="missionComplete">✦ MISSION COMPLETE — SIGNAL VERIFIED</div>`,
    `<div class="mission-topline"><span class="mission-tag">02 / HUMAN PERFORMANCE</span><span>CAPACITY: 10 UNITS</span></div><h3>Build a week that can last.</h3><p>You have ten energy units to distribute. Keep the focus high, but protect recovery and connection too. A good system should be repeatable, not heroic once.</p><div class="allocation"><div class="alloc-row"><label for="focusRange">FOCUS</label><input id="focusRange" type="range" min="0" max="6" value="4"><output id="focusOut">4</output></div><div class="alloc-row"><label for="recoveryRange">RECOVERY</label><input id="recoveryRange" type="range" min="0" max="6" value="4"><output id="recoveryOut">4</output></div><div class="alloc-row"><label for="connectionRange">CONNECTION</label><input id="connectionRange" type="range" min="0" max="6" value="2"><output id="connectionOut">2</output></div></div><div class="alloc-total"><span>TOTAL ALLOCATED</span><strong id="allocationTotal">10 / 10</strong></div><div class="feedback" id="missionFeedback">Rule: use all 10 units. Each category needs a minimum allocation to keep the system resilient.</div><button class="game-action" id="checkAllocation">TEST THE SYSTEM ↗</button><div class="mission-complete" id="missionComplete">✦ MISSION COMPLETE — SUSTAINABILITY CHECK PASSED</div>`,
    `<div class="mission-topline"><span class="mission-tag">03 / LIVING HERITAGE</span><span>FIELD NOTES: 0 / 3</span></div><h3>Explore the stories inside a home.</h3><p>Tap all three markers in this Peranakan-inspired concept room. Each one opens a different layer of the experience: place, craft and memory.</p><div class="house-explore"><div class="house-illustration"><div class="house-skyline"></div><div class="heritage-house"><div class="house-roof"></div><div class="house-walls"><i></i><i></i><i></i></div><div class="house-step"></div></div><button class="hotspot h1" data-artifact="architecture" aria-label="Explore architecture">1</button><button class="hotspot h2" data-artifact="craft" aria-label="Explore craft">2</button><button class="hotspot h3" data-artifact="memory" aria-label="Explore memory">3</button></div><div class="artifact-list"><button class="artifact" data-artifact="architecture"><b>01 / PLACE & ARCHITECTURE</b><small>Space, thresholds, patterns</small></button><button class="artifact" data-artifact="craft"><b>02 / OBJECTS & CRAFT</b><small>Materials, making, detail</small></button><button class="artifact" data-artifact="memory"><b>03 / STORIES & MEMORY</b><small>Voices, rituals, everyday life</small></button><div class="artifact-copy" id="artifactCopy">Select a marker to uncover a layer of the house.</div></div></div><div class="feedback" id="missionFeedback">Explore all three markers to complete this mission.</div><div class="mission-complete" id="missionComplete">✦ MISSION COMPLETE — THE HOUSE IS OPEN</div>`,
  ];
  function selectMission(index) {
    state.mission = index;
    $$(".mission-tab").forEach((b, i) => {
      b.classList.toggle("active", i === index);
      b.setAttribute("aria-selected", String(i === index));
    });
    $("#missionPanel").innerHTML = missionMarkup[index];
    wireMission(index);
    if (state.completed.has(index)) markPanelComplete();
  }
  function markPanelComplete() {
    const el = $("#missionComplete");
    if (el) el.classList.add("show");
  }
  function completeMission(index) {
    if (state.completed.has(index)) return;
    state.completed.add(index);
    $("#state" + index).textContent = "✓";
    $$(".mission-tab")[index].classList.add("done");
    $("#score").textContent =
      String(state.completed.size).padStart(2, "0") + " / 03";
    $("#progressFill").style.width = (state.completed.size / 3) * 100 + "%";
    markPanelComplete();
    $("#lockText").textContent =
      state.completed.size === 3
        ? "All signals verified. Your dossier is ready."
        : "Keep going. " +
          (3 - state.completed.size) +
          " mission" +
          (3 - state.completed.size === 1 ? "" : "s") +
          " remaining.";
    if (state.completed.size === 3) {
      $("#dossierUnlock").disabled = false;
      $("#dossierUnlock").textContent = "UNLOCK PERSONAL DOSSIER ↗";
      toast("ALL MISSIONS COMPLETE — DOSSIER READY");
    } else {
      toast("MISSION COMPLETE — " + missionNames[index].toUpperCase());
    }
  }
  function wireMission(index) {
    if (index === 0) {
      $$("[data-path]").forEach((b) =>
        b.addEventListener("click", () => {
          const fb = $("#missionFeedback");
          if (b.dataset.path === "safe") {
            fb.classList.remove("error");
            fb.textContent =
              "Correct. The route avoids the compromised relay and keeps the destination verified.";
            completeMission(0);
            b.style.borderColor = "var(--lime)";
          } else {
            fb.classList.add("error");
            fb.textContent =
              b.dataset.path === "bad"
                ? "That path crosses the compromised relay. A fast route is not a trusted route."
                : "This route reaches an unverified endpoint. Check every hop, not just the final destination.";
          }
        }),
      );
    }
    if (index === 1) {
      const keys = ["focus", "recovery", "connection"];
      function update() {
        let total = 0;
        keys.forEach((k) => {
          const v = Number($("#" + k + "Range").value);
          state.allocation[k] = v;
          $("#" + k + "Out").value = v;
          total += v;
        });
        $("#allocationTotal").textContent = total + " / 10";
        $("#allocationTotal").style.color =
          total === 10 ? "var(--lime)" : "#ffad92";
      }
      keys.forEach((k) =>
        $("#" + k + "Range").addEventListener("input", update),
      );
      update();
      $("#checkAllocation").addEventListener("click", () => {
        const a = state.allocation,
          total = a.focus + a.recovery + a.connection,
          fb = $("#missionFeedback");
        if (total !== 10) {
          fb.classList.add("error");
          fb.textContent =
            "You have " +
            (total < 10 ? "unallocated" : "over-allocated") +
            " energy. The system needs exactly 10 units.";
        } else if (a.focus < 3 || a.recovery < 3 || a.connection < 2) {
          fb.classList.add("error");
          fb.textContent =
            "The total is balanced, but one part of the system is underfunded. Minimums: focus 3, recovery 3, connection 2.";
        } else {
          fb.classList.remove("error");
          fb.textContent =
            "Resilient allocation. Focus is protected, recovery is funded, and connection is not treated as optional.";
          completeMission(1);
        }
      });
    }
    if (index === 2) {
      const details = {
        architecture:
          "A home is a spatial story. Entrances, courtyards, thresholds and ornament can reveal how people move through daily life.",
        craft:
          "Materials carry knowledge. Pattern, tile, woodwork, textiles and household objects can become entry points into making and exchange.",
        memory:
          "A house is more than its structure. Oral histories, family routines, foodways and everyday rituals give the space its human meaning.",
      };
      $$("[data-artifact]").forEach((b) =>
        b.addEventListener("click", () => {
          const k = b.dataset.artifact;
          state.artifacts.add(k);
          $$("[data-artifact]").forEach((x) =>
            x.classList.toggle("active", x.dataset.artifact === k),
          );
          $("#artifactCopy").textContent = details[k];
          $("#missionFeedback").textContent =
            "FIELD NOTES: " + state.artifacts.size + " / 3 layers explored.";
          if (state.artifacts.size === 3) {
            $("#missionFeedback").classList.remove("error");
            $("#missionFeedback").textContent =
              "All three layers explored. The room is no longer just a facade—it has context.";
            completeMission(2);
          }
        }),
      );
    }
  }
  $$(".mission-tab").forEach((b) =>
    b.addEventListener("click", () => selectMission(Number(b.dataset.mission))),
  );
  $("#dossierUnlock").addEventListener("click", () => {
    if (state.completed.size === 3) {
      $("#dossier").classList.add("unlocked");
      $("#dossier").scrollIntoView({
        behavior: reducedMotion() ? "auto" : "smooth",
        block: "center",
      });
    }
  });
  // Used by main.js to start on mission one
  window.Fieldnotes.selectMission = selectMission;
})();
