(() => {
  const root = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const navLinksContainer = document.getElementById("nav-links");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const toastEl = document.getElementById("toast");
  const yearEl = document.getElementById("year");

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Theme persistence
  const savedTheme = localStorage.getItem("kg-portfolio-theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    root.setAttribute("data-theme", savedTheme);
  }

  themeToggle?.addEventListener("click", () => {
    const current = root.getAttribute("data-theme") || "dark";
    const next = current === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("kg-portfolio-theme", next);
  });

  // Mobile menu
  mobileMenuBtn?.addEventListener("click", () => {
    const isOpen = navLinksContainer.classList.toggle("open");
    mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navLinksContainer.classList.remove("open");
      mobileMenuBtn?.setAttribute("aria-expanded", "false");
    });
  });

  // Scroll spy for nav links
  const sections = navLinks
    .map((link) => {
      const id = link.getAttribute("href")?.slice(1);
      return id ? document.getElementById(id) : null;
    })
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.forEach((link) => {
              link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sections.forEach((sec) => observer.observe(sec));
  }

  // Hero interactive code tabs
  const codeTabs = Array.from(document.querySelectorAll(".code-tab"));
  const codePanels = Array.from(document.querySelectorAll(".code-panel"));

  codeTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.tab;
      codeTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", String(active));
      });
      codePanels.forEach((panel) => {
        panel.classList.toggle("active", panel.dataset.panel === target);
      });
    });
  });

  // Project filtering
  const filterBtns = Array.from(document.querySelectorAll(".filter-btn"));
  const projectCards = Array.from(document.querySelectorAll(".project-card"));

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter || "all";
      filterBtns.forEach((b) => b.classList.toggle("active", b === btn));

      projectCards.forEach((card) => {
        const categories = (card.dataset.categories || "").split(" ");
        const matches = filter === "all" || categories.includes(filter);
        card.classList.toggle("is-hidden", !matches);
      });
    });
  });

  // Toast helper
  let toastTimer = null;
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2600);
  }

  async function copyText(text, label) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(`Copied ${label}: ${text}`);
    } catch {
      showToast(`${label}: ${text}`);
    }
  }

  document.querySelectorAll(".copy-chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      const val = btn.getAttribute("data-copy");
      if (val) copyText(val, "contact");
    });
  });

  // Project Architecture Modal
  const PROJECT_DETAILS = {
    "ai-interviewer": {
      badge: "Python • FastAPI • Gemini AI",
      title: "AI Interviewer",
      overview:
        "Full-stack AI mock-interview application where users upload a resume (PDF or text) and a job description, then answer role-specific questions one at a time.",
      highlights: [
        "Implemented secure JWT authentication with bcrypt password hashing, per-user data isolation, and a daily usage limit using FastAPI and SQLAlchemy.",
        "Integrated the Gemini AI API to score each answer from 1 to 5 with constructive feedback and generate a final interview report.",
        "Added safeguards against prompt injection on user-supplied resume, job description, and answer inputs.",
        "Structured the backend cleanly into routers, services, and models, backed by automated tests written with pytest."
      ],
      stack: ["Python", "FastAPI", "SQLAlchemy", "SQLite", "JavaScript", "Gemini AI API", "pytest"]
    },
    "habit-tracker": {
      badge: "Python • Django • Gemini AI",
      title: "AI-Powered Focus & Habit Tracker",
      overview:
        "Full-stack habit-tracking web application built with Django and SQLite to help users build consistent routines and review weekly progress.",
      highlights: [
        "Implemented secure user authentication so each user maintains isolated habit records and logs.",
        "Built habit management workflows, progress tracking, streak calculation logic, and dashboard analytics.",
        "Integrated the Gemini AI API to generate personalized weekly habit reviews and actionable recommendations."
      ],
      stack: ["Python", "Django", "SQLite", "HTML", "CSS", "JavaScript", "Gemini AI API"]
    },
    "employee-ms": {
      badge: "Python • Django • SQL",
      title: "Employee Management System",
      overview:
        "Structured Django web application designed to manage employee records reliably with secure login authentication and full CRUD capabilities.",
      highlights: [
        "Implemented secure login authentication and complete Create, Read, Update, and Delete workflows.",
        "Applied Object-Oriented Programming (OOP) principles and structured SQL database integration for maintainable data handling.",
        "Conducted testing and debugging across forms and database operations to ensure reliability and data accuracy."
      ],
      stack: ["Python", "Django", "SQL", "HTML", "CSS"]
    }
  };

  const modal = document.getElementById("project-modal");
  const modalBadge = document.getElementById("modal-badge");
  const modalTitle = document.getElementById("modal-title");
  const modalBody = document.getElementById("modal-body");
  const modalRepoLink = document.getElementById("modal-repo-link");
  const modalClose = document.getElementById("modal-close");
  const modalDismiss = document.getElementById("modal-dismiss");

  function closeModal() {
    if (!modal) return;
    modal.hidden = true;
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function openModal(projectKey, triggerEl) {
    const data = PROJECT_DETAILS[projectKey];
    if (!data || !modal || !modalBadge || !modalTitle || !modalBody) return;

    const cardLink = triggerEl?.closest(".project-card")?.querySelector(".project-link")?.getAttribute("href");
    if (modalRepoLink) {
      if (cardLink) {
        modalRepoLink.href = cardLink;
        modalRepoLink.hidden = false;
      } else {
        modalRepoLink.removeAttribute("href");
        modalRepoLink.hidden = true;
      }
    }

    modalBadge.textContent = data.badge;
    modalTitle.textContent = data.title;
    modalBody.innerHTML = `
      <p>${data.overview}</p>
      <h4>Key Engineering Highlights</h4>
      <ul>${data.highlights.map((item) => `<li>${item}</li>`).join("")}</ul>
      <h4>Technology Stack</h4>
      <div class="tag-group compact">${data.stack.map((tech) => `<span class="tag">${tech}</span>`).join("")}</div>
    `;

    modal.hidden = false;
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modalClose?.focus();
  }

  document.querySelectorAll(".project-detail-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-project");
      if (key) openModal(key, btn);
    });
  });

  modalClose?.addEventListener("click", closeModal);
  modalDismiss?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (event) => {
    if (event.target === modal) closeModal();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal && !modal.hidden) {
      closeModal();
    }
  });

  // Contact form mailto draft with mobile-friendly fallback controls
  const contactForm = document.getElementById("contact-form");
  const formFeedback = document.getElementById("form-feedback");

  contactForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.getElementById("sender-name")?.value.trim();
    const email = document.getElementById("sender-email")?.value.trim();
    const message = document.getElementById("sender-message")?.value.trim();

    if (!name || !email || !message) {
      if (formFeedback) formFeedback.textContent = "Please fill in your name, email, and message.";
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const plainBody = `Name: ${name}\nEmail: ${email}\n\n${message}`;
    const mailtoUrl = `mailto:kirubalinig784@gmail.com?subject=${subject}&body=${encodeURIComponent(plainBody)}`;

    if (formFeedback) {
      formFeedback.innerHTML = "";
      const info = document.createElement("span");
      info.textContent = "Draft ready. If your email app did not open automatically:";

      const actions = document.createElement("div");
      actions.className = "form-fallback-actions";

      const openLink = document.createElement("a");
      openLink.href = mailtoUrl;
      openLink.className = "btn btn-sm btn-secondary";
      openLink.textContent = "Tap to Open Email App";

      const copyBtn = document.createElement("button");
      copyBtn.type = "button";
      copyBtn.className = "btn btn-sm btn-ghost";
      copyBtn.textContent = "Copy Message";
      copyBtn.addEventListener("click", () => copyText(plainBody, "message"));

      actions.append(openLink, copyBtn);
      formFeedback.append(info, actions);
    }

    const tempLink = document.createElement("a");
    tempLink.href = mailtoUrl;
    tempLink.style.display = "none";
    document.body.appendChild(tempLink);
    tempLink.click();
    tempLink.remove();
  });
})();

