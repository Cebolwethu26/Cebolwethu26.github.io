/**
 * Portfolio interactivity — Cebsile Pearl Manikela
 * Vanilla JavaScript (zero external dependencies, GitHub Pages compatible).
 */

const PORTFOLIO_CONFIG = {
  // Replace with your PDF path inside the repository once uploaded:
  cvUrl: "./assets/Cebsile-Pearl-Manikela-CV.pdf",
  cvFilename: "Cebsile-Pearl-Manikela-CV.pdf",

  // Public email displayed in the Contact section and copied profile summary.
  publicEmail: "cebbymanik@gmail.com",

  summaryText: [
    "Cebsile Pearl Manikela",
    "Software Developer | Python & Process Automation | AI/ML Engineering Aspirant",
    "South Africa (SAST, UTC+2) — Remote Ready (dedicated home office, fiber internet, backup power)",
    "Background: N6 Certificate in Mechanical Engineering (Westwood FET College, Power Machines distinction); automotive technical operations at Motus Aftermarket Parts (June 2023 – May 2025) and Junior Mechanic Assistant at Simterv Trading (August 2021 – September 2022).",
    "Training & Tools: Python, Git, GitHub, TypeScript (VukaBiz Hub), Microsoft Dynamics 365, Blue Prism Foundation Training, Google AI Essentials Specialization.",
    "Email: cebbymanik@gmail.com",
    "GitHub: https://github.com/Cebolwethu26",
    "LinkedIn: https://www.linkedin.com/in/cebsile-manikela-8a91701a3",
  ].join("\n"),
};

const PROJECT_DETAILS = {
  "vukabiz-hub": {
    meta: "Personal Development Project · GitHub & TypeScript",
    title: "VukaBiz Hub",
    description:
      "Full-stack business verification platform developed using GitHub and TypeScript. Shared as part of an active portfolio transitioning into software engineering.",
    classification: "Personal software development project (not commercial employment).",
    tech: "TypeScript, GitHub (full-stack business verification repository).",
    note: "No unverified deployment metrics, revenue figures, or user counts are claimed.",
    url: "https://github.com/Cebolwethu26/vukabiz-hub",
  },
  "python-automation": {
    meta: "Personal Development Project · Python CLI",
    title: "Python Data Automation Script",
    description:
      "Modular Python command-line application created for structured data processing and validation workflows.",
    classification: "Personal development project focused on Python automation.",
    tech: "Python, command-line scripting, Git, GitHub.",
    note: "Represents hands-on automation scripting practice without fabricated performance benchmarks.",
    url: "https://github.com/Cebolwethu26/Data-Automotion-script",
  },
  "freight-ml": {
    meta: "Assessment Repository · Python & Machine Learning",
    title: "Freight Rate ML Assessment",
    description:
      "Python-based machine learning assessment repository hosted on GitHub for review and transparency.",
    classification: "Technical assessment repository.",
    tech: "Python, machine learning assessment codebase, GitHub.",
    note: "Explicitly labeled as an assessment. Completion status, evaluation scores, and model results are not claimed.",
    url: "https://github.com/Cebolwethu26/freight-rate-ml-assessment",
  },
  "andes-one": {
    meta: "Platform Concept · Fintech Proposal",
    title: "ANDES ONE",
    description:
      "Proposed fintech platform concept focused on international banking and cross-border payments.",
    classification: "Exploratory concept proposal.",
    tech: "Concept repository hosted on GitHub.",
    note: "Not a deployed, regulated, or operational banking product. Shared strictly as a product and architecture concept.",
    url: "https://github.com/Cebolwethu26/Andes-One",
  },
};

function initFooterYear() {
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

function initOptionalEmail() {
  const email = PORTFOLIO_CONFIG.publicEmail.trim();
  if (!email) return;

  const emailRow = document.getElementById("email-row");
  const emailLink = document.getElementById("email-link");
  if (emailRow && emailLink) {
    emailLink.href = `mailto:${email}`;
    emailLink.textContent = email;
    emailRow.hidden = false;
  }
}

function initMobileMenu() {
  const toggleBtn = document.getElementById("menu-toggle");
  const drawer = document.getElementById("mobile-drawer");
  if (!toggleBtn || !drawer) return;

  const setOpen = (isOpen) => {
    drawer.hidden = !isOpen;
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
    toggleBtn.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu"
    );
  };

  toggleBtn.addEventListener("click", () => {
    setOpen(drawer.hidden);
  });

  drawer.querySelectorAll("a, button").forEach((el) => {
    el.addEventListener("click", () => setOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !drawer.hidden) {
      setOpen(false);
      toggleBtn.focus();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 860 && !drawer.hidden) {
      setOpen(false);
    }
  });
}

function initActiveNavObserver() {
  const navLinks = Array.from(document.querySelectorAll(".nav-link, .mobile-nav-link"));
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  if (!sections.length || !("IntersectionObserver" in window)) return;

  const setActive = (id) => {
    navLinks.forEach((link) => {
      const target = link.getAttribute("href");
      link.classList.toggle("is-active", target === `#${id}`);
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      if (visible[0]?.target?.id) {
        setActive(visible[0].target.id);
      }
    },
    {
      rootMargin: "-25% 0px -55% 0px",
      threshold: [0.1, 0.35, 0.6],
    }
  );

  sections.forEach((section) => observer.observe(section));
}

function initProjectFilters() {
  const filterBtns = Array.from(document.querySelectorAll(".filter-btn"));
  const cards = Array.from(document.querySelectorAll(".project-card"));
  const statusEl = document.getElementById("filter-status");
  if (!filterBtns.length || !cards.length) return;

  const applyFilter = (category) => {
    let visibleCount = 0;

    cards.forEach((card) => {
      const matches = category === "all" || card.dataset.category === category;
      card.hidden = !matches;
      if (matches) visibleCount += 1;
    });

    filterBtns.forEach((btn) => {
      const isActive = btn.dataset.filter === category;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-selected", String(isActive));
    });

    if (statusEl) {
      const label = category === "all" ? "all" : category;
      statusEl.textContent = `Showing ${visibleCount} of ${cards.length} items (${label}).`;
    }
  };

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      applyFilter(btn.dataset.filter || "all");
    });
  });
}

function createModalController(modalEl) {
  let lastTrigger = null;

  const close = () => {
    if (!modalEl || modalEl.hidden) return;
    modalEl.hidden = true;
    document.body.classList.remove("modal-open");
    if (lastTrigger instanceof HTMLElement) {
      lastTrigger.focus();
    }
  };

  const open = (trigger) => {
    if (!modalEl) return;
    lastTrigger = trigger || document.activeElement;
    modalEl.hidden = false;
    document.body.classList.add("modal-open");
    const closeBtn = modalEl.querySelector("[data-modal-close]");
    if (closeBtn instanceof HTMLElement) {
      closeBtn.focus();
    }
  };

  modalEl?.querySelectorAll("[data-modal-close]").forEach((btn) => {
    btn.addEventListener("click", close);
  });

  modalEl?.addEventListener("click", (event) => {
    if (event.target === modalEl) {
      close();
    }
  });

  return { open, close, el: modalEl };
}

function initModals() {
  const projectModal = createModalController(document.getElementById("project-modal"));
  const cvModal = createModalController(document.getElementById("cv-modal"));

  // Close topmost open modal on Escape
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    if (projectModal.el && !projectModal.el.hidden) {
      projectModal.close();
    } else if (cvModal.el && !cvModal.el.hidden) {
      cvModal.close();
    }
  });

  // Project Detail Triggers
  document.querySelectorAll("[data-project-detail]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-project-detail");
      const detail = key ? PROJECT_DETAILS[key] : null;
      if (!detail) return;

      document.getElementById("project-modal-meta").textContent = detail.meta;
      document.getElementById("project-modal-title").textContent = detail.title;
      document.getElementById("project-modal-description").textContent = detail.description;
      document.getElementById("project-modal-classification").textContent = detail.classification;
      document.getElementById("project-modal-tech").textContent = detail.tech;
      document.getElementById("project-modal-note").textContent = detail.note;
      const repoLink = document.getElementById("project-modal-link");
      if (repoLink instanceof HTMLAnchorElement) {
        repoLink.href = detail.url;
      }

      projectModal.open(btn);
    });
  });

  // Download CV Triggers — checks for a real PDF first, avoiding SPA HTML fallbacks or 404 errors
  const triggerPdfDownload = () => {
    const link = document.createElement("a");
    link.href = PORTFOLIO_CONFIG.cvUrl;
    link.download = PORTFOLIO_CONFIG.cvFilename;
    link.rel = "noopener";
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  document.querySelectorAll("[data-cv-trigger]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      if (window.location.protocol === "file:") {
        cvModal.open(btn);
        return;
      }

      try {
        const response = await fetch(PORTFOLIO_CONFIG.cvUrl, { method: "HEAD" });
        const contentType = response.headers.get("content-type") || "";
        if (response.ok && contentType.toLowerCase().includes("pdf")) {
          triggerPdfDownload();
          return;
        }
      } catch {
        // Fall through to CV modal with clear recruiter and owner instructions
      }

      cvModal.open(btn);
    });
  });
}

function initCopySummary() {
  const copyBtn = document.getElementById("copy-summary-btn");
  const feedbackEl = document.getElementById("copy-feedback");
  if (!copyBtn || !feedbackEl) return;

  let timerId = null;

  const showFeedback = (message) => {
    feedbackEl.textContent = message;
    if (timerId) window.clearTimeout(timerId);
    timerId = window.setTimeout(() => {
      feedbackEl.textContent = "";
    }, 4000);
  };

  copyBtn.addEventListener("click", async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(PORTFOLIO_CONFIG.summaryText);
        showFeedback("Profile summary copied to clipboard.");
        return;
      }

      // Fallback for non-HTTPS contexts
      const textarea = document.createElement("textarea");
      textarea.value = PORTFOLIO_CONFIG.summaryText;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      const copied = document.execCommand("copy");
      textarea.remove();
      showFeedback(
        copied
          ? "Profile summary copied to clipboard."
          : "Unable to copy automatically. Please copy links from the panel."
      );
    } catch {
      showFeedback("Unable to copy automatically. Please copy links from the panel.");
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initFooterYear();
  initOptionalEmail();
  initMobileMenu();
  initActiveNavObserver();
  initProjectFilters();
  initModals();
  initCopySummary();
});
