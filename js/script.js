/* ==========================================================================
   EVERYDAY SECURITY & PHISHING CHECKS — Client-Side Interactivity
   No backend or real credentials; stores checklist state locally in browser.
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_KEY = "edbytes_m2_security_checklist_v1";

  /* 1. Mobile Navigation Toggle */
  const navToggle = document.getElementById("navToggle");
  const primaryNav = document.getElementById("primaryNav");
  const navLinks = document.querySelectorAll(".nav-link");

  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = primaryNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        primaryNav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* 2. Active Section Highlighting in Navigation */
  const sections = document.querySelectorAll("main section[id]");
  if ("IntersectionObserver" in window && sections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navLinks.forEach((link) => {
              link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
            });
          }
        });
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: 0.01 }
    );

    sections.forEach((sec) => observer.observe(sec));
  }

  /* 3. Interactive Five Personal Security Actions Checklist */
  const checkboxes = document.querySelectorAll(".action-checkbox");
  const progressCountEl = document.getElementById("progressCount");
  const progressBarFillEl = document.getElementById("progressBarFill");
  const progressBarTrackEl = document.getElementById("progressBarTrack");
  const resetChecklistBtn = document.getElementById("resetChecklistBtn");

  function loadChecklistState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  function saveChecklistState(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* Ignore storage restrictions in private view-only contexts */
    }
  }

  function syncChecklistUI() {
    const total = checkboxes.length;
    let checkedCount = 0;

    checkboxes.forEach((checkbox) => {
      const card = checkbox.closest(".action-card");
      const statusLabel = card ? card.querySelector(".action-status-label") : null;
      const isChecked = checkbox.checked;

      if (isChecked) {
        checkedCount += 1;
      }

      if (card) {
        card.classList.toggle("is-checked", isChecked);
      }

      if (statusLabel) {
        statusLabel.textContent = isChecked ? "Completed" : "Pending";
      }
    });

    if (progressCountEl) {
      progressCountEl.textContent = `${checkedCount} of ${total}`;
    }

    if (progressBarFillEl) {
      const pct = total > 0 ? Math.round((checkedCount / total) * 100) : 0;
      progressBarFillEl.style.width = `${pct}%`;
    }

    if (progressBarTrackEl) {
      progressBarTrackEl.setAttribute("aria-valuenow", String(checkedCount));
    }
  }

  const savedState = loadChecklistState();
  checkboxes.forEach((checkbox) => {
    const id = checkbox.dataset.id;
    if (id && typeof savedState[id] === "boolean") {
      checkbox.checked = savedState[id];
    }

    checkbox.addEventListener("change", () => {
      const currentState = loadChecklistState();
      if (id) {
        currentState[id] = checkbox.checked;
        saveChecklistState(currentState);
      }
      syncChecklistUI();
    });
  });

  if (resetChecklistBtn) {
    resetChecklistBtn.addEventListener("click", () => {
      checkboxes.forEach((checkbox) => {
        checkbox.checked = false;
      });
      saveChecklistState({});
      syncChecklistUI();
    });
  }

  syncChecklistUI();

  /* 4. Interactive Dummy Test Runner (Section 5) */
  const runNormalBtn = document.getElementById("runNormalTest");
  const runBoundaryBtn = document.getElementById("runBoundaryTest");
  const simulatorOutput = document.getElementById("simulatorOutput");

  const DUMMY_TEST_CASES = {
    normal: {
      title: "Test Case 1 Result: No Obvious Warning Sign Identified",
      isNormal: true,
      summary:
        "Evaluated fictional message from cohort-updates@training.example (Weekly Study Group Timing).",
      checks: [
        "Urgency / Fear Pressure: None detected.",
        "Password / Verification Code Request: None detected.",
        "Mismatched Bank or Link Domain: None detected (no sign-in link included).",
        "Unexpected Attachment: None detected."
      ],
      recommendation:
        "No obvious warning sign was identified. Still confirm schedule details directly on the official calendar whenever you want extra certainty."
    },
    boundary: {
      title: "Test Case 2 Result: Warning Signs Flagged — Do Not Click Link",
      isNormal: false,
      summary:
        "Evaluated fictional message from security-notice@portal-alert.example.invalid (URGENT: Account Suspension in 20 Minutes).",
      checks: [
        "Urgency / Fear Pressure: Flagged ('Account Suspension in 20 Minutes').",
        "Password Request: Flagged (asks to confirm password immediately).",
        "Suspicious Link Domain: Flagged ('verify-account.example.invalid').",
        "Uncertainty Note: Warning signs indicate high risk, though a single text snippet cannot confirm intent without independent verification."
      ],
      recommendation:
        "Do not interact with the link or enter credentials. Verify independently using the official bookmarked site or trusted IT support contact."
    }
  };

  function renderTestResult(key) {
    if (!simulatorOutput) return;
    const data = DUMMY_TEST_CASES[key];
    if (!data) return;

    simulatorOutput.innerHTML = "";

    const titleEl = document.createElement("p");
    titleEl.className = `sim-result-title ${data.isNormal ? "is-normal" : "is-flagged"}`;
    titleEl.textContent = data.title;

    const summaryEl = document.createElement("p");
    summaryEl.style.margin = "0 0 0.4rem";
    summaryEl.textContent = data.summary;

    const listEl = document.createElement("ul");
    listEl.className = "sim-list";
    data.checks.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      listEl.appendChild(li);
    });

    const recEl = document.createElement("p");
    recEl.style.margin = "0.45rem 0 0";
    const strongEl = document.createElement("strong");
    strongEl.textContent = "Recommended Action: ";
    recEl.appendChild(strongEl);
    recEl.appendChild(document.createTextNode(data.recommendation));

    simulatorOutput.appendChild(titleEl);
    simulatorOutput.appendChild(summaryEl);
    simulatorOutput.appendChild(listEl);
    simulatorOutput.appendChild(recEl);
  }

  if (runNormalBtn) {
    runNormalBtn.addEventListener("click", () => renderTestResult("normal"));
  }

  if (runBoundaryBtn) {
    runBoundaryBtn.addEventListener("click", () => renderTestResult("boundary"));
  }
})();
