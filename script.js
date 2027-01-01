(function () {
  "use strict";

  const GMAIL_ADDRESS = "sathvik0306@gmail.com";
  const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${GMAIL_ADDRESS}`;
  const PROJECTS = Array.isArray(window.PORTFOLIO_PROJECTS) ? window.PORTFOLIO_PROJECTS : [];

  const header = document.getElementById("site-header");
  const themeToggle = document.getElementById("theme-toggle");
  const menuToggle = document.getElementById("menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const featuredGrid = document.getElementById("featured-projects-grid");
  const repoIndexWrap = document.getElementById("repo-index-wrap");
  const repoIndexHeading = document.getElementById("repo-index-heading");
  const repoIndexList = document.getElementById("repo-index-list");
  const filterBtns = Array.from(document.querySelectorAll(".filter-btn"));

  const modal = document.getElementById("project-modal");
  const modalContent = document.getElementById("modal-content");
  const modalCloseBtn = document.getElementById("modal-close-btn");
  let lastFocusedElement = null;

  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  // ---------- Toast ----------
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2800);
  }

  // ---------- Safe HTML escaping ----------
  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // ---------- Theme Toggle ----------
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") || "dark";
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try {
        localStorage.setItem("nsk-theme", next);
      } catch (e) {}
    });
  }

  // ---------- Header scroll state ----------
  function updateHeaderScroll() {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 14);
  }
  window.addEventListener("scroll", updateHeaderScroll, { passive: true });
  updateHeaderScroll();

  // ---------- Mobile Menu ----------
  if (menuToggle && mobileDrawer) {
    const closeDrawer = () => {
      mobileDrawer.hidden = true;
      menuToggle.setAttribute("aria-expanded", "false");
    };

    menuToggle.addEventListener("click", () => {
      const isOpen = !mobileDrawer.hidden;
      mobileDrawer.hidden = isOpen;
      menuToggle.setAttribute("aria-expanded", String(!isOpen));
    });

    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeDrawer);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !mobileDrawer.hidden) {
        closeDrawer();
      }
    });
  }

  // ---------- Active Nav Highlight ----------
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  const navLinks = Array.from(document.querySelectorAll(".site-nav .nav-link"));

  if ("IntersectionObserver" in window && sections.length && navLinks.length) {
    const navObserver = new IntersectionObserver(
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
      { rootMargin: "-30% 0px -55% 0px" }
    );
    sections.forEach((s) => navObserver.observe(s));
  }

  // ---------- Scroll Reveal ----------
  const revealItems = Array.from(document.querySelectorAll(".reveal"));
  if ("IntersectionObserver" in window && revealItems.length) {
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("visible"));
  }

  // ---------- Render Projects ----------
  function updateFilterCounts() {
    const counts = {
      all: PROJECTS.length,
      featured: PROJECTS.filter((p) => p.categories.includes("featured")).length,
      web: PROJECTS.filter((p) => p.categories.includes("web")).length,
      android: PROJECTS.filter((p) => p.categories.includes("android")).length,
      archive: PROJECTS.filter((p) => p.categories.includes("archive")).length
    };
    Object.entries(counts).forEach(([key, val]) => {
      const el = document.getElementById(`count-${key}`);
      if (el) el.textContent = String(val);
    });
  }

  function renderFeaturedCard(project) {
    const liveAction = project.liveUrl
      ? `<a href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer" class="action-link action-primary">${escapeHtml(project.liveLabel || "Live Site")} <span aria-hidden="true">↗</span></a>`
      : "";
    const overlayLive = project.liveUrl
      ? `<a href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer" class="overlay-btn overlay-btn-primary">${escapeHtml(project.liveLabel || "Live Site")}</a>`
      : "";
    const releaseAction = project.releaseUrl
      ? `<a href="${escapeHtml(project.releaseUrl)}" target="_blank" rel="noopener noreferrer" class="action-link">${escapeHtml(project.releaseLabel || "Release")} <span aria-hidden="true">↗</span></a>`
      : "";
    const stackTags = project.stack
      .slice(0, 5)
      .map((tag) => `<li>${escapeHtml(tag)}</li>`)
      .join("");

    return `
      <article class="project-card glass" data-project-id="${escapeHtml(project.id)}">
        <div class="project-media">
          <img
            src="${escapeHtml(project.image)}"
            alt="${escapeHtml(project.imageAlt)}"
            width="1280"
            height="720"
          />
          <div class="project-overlay">
            ${overlayLive}
            <a href="${escapeHtml(project.repoUrl)}" target="_blank" rel="noopener noreferrer" class="overlay-btn">GitHub</a>
            <button type="button" class="overlay-btn" data-open-brief="${escapeHtml(project.id)}">Brief</button>
          </div>
        </div>
        <div class="project-body">
          <div class="project-meta-top">
            <span class="project-index">${escapeHtml(project.index)}</span>
            <span>${escapeHtml(project.language)} &middot; ${escapeHtml(project.year)}</span>
          </div>
          <h3 class="project-title">${escapeHtml(project.title)}</h3>
          <p class="project-repo">${escapeHtml(project.repo)}</p>
          <p class="project-brief">${escapeHtml(project.shortBrief)}</p>
          <ul class="tech-row" aria-label="Technologies used">${stackTags}</ul>
          <div class="project-actions">
            ${liveAction}
            ${releaseAction}
            <a href="${escapeHtml(project.repoUrl)}" target="_blank" rel="noopener noreferrer" class="action-link">GitHub <span aria-hidden="true">↗</span></a>
            <button type="button" class="action-brief-btn" data-open-brief="${escapeHtml(project.id)}">Inspect brief</button>
          </div>
        </div>
      </article>
    `;
  }

  function renderRepoRow(project) {
    const liveAction = project.liveUrl
      ? `<a href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer" class="action-link action-primary">${escapeHtml(project.liveLabel || "Open Site")} <span aria-hidden="true">↗</span></a>`
      : "";
    return `
      <article class="repo-row" data-project-id="${escapeHtml(project.id)}">
        <span class="repo-num">${escapeHtml(project.index)}</span>
        <div class="repo-name-col">
          <h4>${escapeHtml(project.title)}</h4>
          <span class="repo-slug">${escapeHtml(project.repo)}</span>
        </div>
        <div class="repo-desc-col">
          <p>${escapeHtml(project.shortBrief)}</p>
          <div class="repo-meta-inline">
            <span>${escapeHtml(project.language)}</span>
            <span>${escapeHtml(project.year)}</span>
          </div>
        </div>
        <div class="repo-links-col">
          ${liveAction}
          <a href="${escapeHtml(project.repoUrl)}" target="_blank" rel="noopener noreferrer" class="action-link">Repo <span aria-hidden="true">↗</span></a>
        </div>
      </article>
    `;
  }

  function renderProjects(filter = "all") {
    if (!featuredGrid || !repoIndexList || !repoIndexWrap) return;

    const matching = filter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.categories.includes(filter));

    const featured = matching.filter((p) => p.featured);
    const others = matching.filter((p) => !p.featured);

    featuredGrid.innerHTML = featured.map(renderFeaturedCard).join("");
    featuredGrid.hidden = featured.length === 0;

    repoIndexList.innerHTML = others.map(renderRepoRow).join("");
    repoIndexWrap.hidden = others.length === 0;
    repoIndexWrap.style.marginTop = featured.length === 0 ? "0" : "56px";

    if (repoIndexHeading) {
      repoIndexHeading.textContent =
        filter === "archive"
          ? "Archive, Domain & Learning Repositories"
          : "More Repositories & Web Deployments";
    }

    // Bind Inspect Brief buttons
    featuredGrid.querySelectorAll("[data-open-brief]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openProjectModal(btn.getAttribute("data-open-brief"), btn);
      });
    });
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter") || "all";
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      renderProjects(filter);
    });
  });

  // ---------- Project Modal ----------
  function openProjectModal(projectId, triggerEl) {
    const project = PROJECTS.find((p) => p.id === projectId);
    if (!project || !modal || !modalContent) return;

    lastFocusedElement = triggerEl || document.activeElement;

    const imageBlock = project.image
      ? `<div class="modal-image"><img src="${escapeHtml(project.image)}" alt="${escapeHtml(project.imageAlt)}" /></div>`
      : "";
    const highlightsList = (project.highlights || [])
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join("");
    const stackList = (project.stack || [])
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join("");
    const liveBtn = project.liveUrl
      ? `<a href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">${escapeHtml(project.liveLabel || "Open Live Site")} ↗</a>`
      : "";
    const releaseBtn = project.releaseUrl
      ? `<a href="${escapeHtml(project.releaseUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">${escapeHtml(project.releaseLabel || "Download APK")} ↗</a>`
      : "";

    modalContent.innerHTML = `
      <p class="modal-eyebrow">Project ${escapeHtml(project.index)} &middot; ${escapeHtml(project.year)}</p>
      <h3 class="modal-title" id="modal-title">${escapeHtml(project.title)}</h3>
      <p class="modal-repo">${escapeHtml(project.repo)}</p>
      ${imageBlock}
      <p class="modal-brief">${escapeHtml(project.shortBrief)}</p>
      <h4 class="modal-subtitle">Engineering Highlights</h4>
      <ul class="modal-highlights">${highlightsList}</ul>
      <h4 class="modal-subtitle">Tech Stack</h4>
      <ul class="tech-row">${stackList}</ul>
      <div class="modal-actions">
        ${liveBtn}
        ${releaseBtn}
        <a href="${escapeHtml(project.repoUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">View Source on GitHub ↗</a>
      </div>
    `;

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    modalCloseBtn?.focus();
  }

  function closeProjectModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
  }

  modalCloseBtn?.addEventListener("click", closeProjectModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeProjectModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && !modal.hidden) closeProjectModal();
  });

  // ---------- Clipboard helper ----------
  async function copyText(text, successMsg) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      showToast(successMsg);
      return true;
    } catch (e) {
      showToast("Copy blocked — please select and copy manually.");
      return false;
    }
  }

  const copyEmailBtn = document.getElementById("copy-email-btn");
  copyEmailBtn?.addEventListener("click", () => {
    copyText(GMAIL_ADDRESS, `Copied ${GMAIL_ADDRESS}`);
  });

  // ---------- Interactive Gmail Composer ----------
  const form = document.getElementById("gmail-contact-form");
  const nameInput = document.getElementById("sender-name");
  const emailInput = document.getElementById("sender-email");
  const subjectInput = document.getElementById("message-subject");
  const bodyInput = document.getElementById("message-body");
  const charCounter = document.getElementById("char-counter");
  const sendBtn = document.getElementById("send-gmail-btn");
  const sendLabel = sendBtn?.querySelector(".btn-label");
  const sendSpinner = sendBtn?.querySelector(".btn-spinner");
  const formStatus = document.getElementById("form-status");
  const openGmailLink = document.getElementById("open-gmail-compose");
  const openMailtoLink = document.getElementById("open-mailto-link");
  const copyMessageBtn = document.getElementById("copy-message-btn");
  const insertTemplateBtn = document.getElementById("insert-template-btn");
  const topicChips = Array.from(document.querySelectorAll(".topic-chip"));

  function buildComposedText() {
    const name = nameInput?.value.trim() || "";
    const email = emailInput?.value.trim() || "";
    const body = bodyInput?.value.trim() || "";
    const lines = [];
    if (body) lines.push(body);
    if (name || email) {
      lines.push("");
      lines.push("---");
      if (name) lines.push(`From: ${name}`);
      if (email) lines.push(`Reply-To: ${email}`);
    }
    return lines.join("\n");
  }

  function syncDraftLinks() {
    const subject = subjectInput?.value.trim() || "Inquiry from your Portfolio";
    const composedBody = buildComposedText();

    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      GMAIL_ADDRESS
    )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(composedBody)}`;

    const mailtoUrl = `mailto:${GMAIL_ADDRESS}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(composedBody)}`;

    if (openGmailLink) openGmailLink.href = gmailUrl;
    if (openMailtoLink) openMailtoLink.href = mailtoUrl;

    if (charCounter && bodyInput) {
      charCounter.textContent = `${bodyInput.value.length} / ${bodyInput.maxLength}`;
    }
  }

  [nameInput, emailInput, subjectInput, bodyInput].forEach((el) => {
    el?.addEventListener("input", () => {
      el.classList.remove("invalid");
      const errKey = el.id === "sender-name"
        ? "err-name"
        : el.id === "sender-email"
          ? "err-email"
          : el.id === "message-subject"
            ? "err-subject"
            : "err-message";
      const errEl = document.getElementById(errKey);
      if (errEl) errEl.textContent = "";
      syncDraftLinks();
    });
  });

  topicChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      topicChips.forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      if (subjectInput) {
        subjectInput.value = chip.getAttribute("data-subject") || "";
        subjectInput.classList.remove("invalid");
        const err = document.getElementById("err-subject");
        if (err) err.textContent = "";
        syncDraftLinks();
        bodyInput?.focus();
      }
    });
  });

  insertTemplateBtn?.addEventListener("click", () => {
    if (subjectInput && !subjectInput.value.trim()) {
      subjectInput.value = "IT Job Opportunity — Software / Full-Stack Role";
    }
    if (bodyInput) {
      bodyInput.value = [
        "Hi Satwik,",
        "",
        "I reviewed your portfolio and GitHub projects (especially your Kotlin Android and full-stack web builds). We have an IT / Software Engineering opportunity that matches your profile.",
        "",
        "Role / Team:",
        "Location / Mode:",
        "Best time to connect:"
      ].join("\n");
      bodyInput.classList.remove("invalid");
      const err = document.getElementById("err-message");
      if (err) err.textContent = "";
    }
    syncDraftLinks();
    showToast("Recruiter template inserted — customize and send!");
    nameInput?.focus();
  });

  copyMessageBtn?.addEventListener("click", () => {
    const subject = subjectInput?.value.trim() || "Inquiry from your Portfolio";
    const text = `To: ${GMAIL_ADDRESS}\nSubject: ${subject}\n\n${buildComposedText()}`;
    copyText(text, "Message copied to clipboard");
  });

  function setStatus(type, htmlContent) {
    if (!formStatus) return;
    formStatus.className = `form-status ${type}`;
    formStatus.innerHTML = htmlContent;
    formStatus.hidden = false;
  }

  function validateForm() {
    let valid = true;
    const checks = [
      {
        el: nameInput,
        errId: "err-name",
        test: (v) => v.length >= 2,
        msg: "Please enter your name."
      },
      {
        el: emailInput,
        errId: "err-email",
        test: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),
        msg: "Please enter a valid reply email address."
      },
      {
        el: subjectInput,
        errId: "err-subject",
        test: (v) => v.length >= 3,
        msg: "Please add a short subject line."
      },
      {
        el: bodyInput,
        errId: "err-message",
        test: (v) => v.length >= 10,
        msg: "Please write at least 10 characters in your message."
      }
    ];

    checks.forEach(({ el, errId, test, msg }) => {
      if (!el) return;
      const value = el.value.trim();
      const errEl = document.getElementById(errId);
      if (!test(value)) {
        valid = false;
        el.classList.add("invalid");
        if (errEl) errEl.textContent = msg;
      } else {
        el.classList.remove("invalid");
        if (errEl) errEl.textContent = "";
      }
    });

    return valid;
  }

  const accountBar = document.getElementById("account-bar");
  const accountText = document.getElementById("account-text");
  const googleSignInBtn = document.getElementById("google-signin-btn");
  const googleSignOutBtn = document.getElementById("google-signout-btn");
  const popupFallback = document.getElementById("popup-fallback");
  const openBrowserSignin = document.getElementById("open-browser-signin");
  const inquiriesPanel = document.getElementById("inquiries-panel");
  const inquiriesHeading = document.getElementById("inquiries-heading");
  const inquiriesCount = document.getElementById("inquiries-count");
  const inquiriesList = document.getElementById("inquiries-list");

  function setLoading(isLoading) {
    if (!sendBtn) return;
    sendBtn.disabled = isLoading;
    if (sendLabel) sendLabel.textContent = isLoading ? "Sending..." : "Send Message";
    if (sendSpinner) sendSpinner.hidden = !isLoading;
  }

  function showPopupFallback(cloud) {
    if (!popupFallback || !openBrowserSignin) return;
    openBrowserSignin.href = cloud?.getStandaloneUrl?.() || window.location.href;
    popupFallback.hidden = false;
  }

  function formatInquiryTime(ts) {
    try {
      const date = ts?.toDate?.();
      if (!date) return "Just now";
      return date.toLocaleString(undefined, {
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      });
    } catch (e) {
      return "Just now";
    }
  }

  function renderInquiries(items, isOwner, errorMsg) {
    if (!inquiriesPanel || !inquiriesList || !inquiriesCount || !inquiriesHeading) return;
    const cloud = window.PortfolioCloud;
    if (!cloud?.getCurrentUser?.()) {
      inquiriesPanel.hidden = true;
      return;
    }

    inquiriesPanel.hidden = false;
    inquiriesHeading.textContent = isOwner ? "Inbox" : "Your Sent Messages";
    inquiriesCount.textContent = String(items.length);

    if (errorMsg) {
      inquiriesList.innerHTML = `<p class="inquiry-empty">${escapeHtml(errorMsg)}</p>`;
      return;
    }

    if (!items.length) {
      inquiriesList.innerHTML = `<p class="inquiry-empty">${
        isOwner
          ? "No inquiries yet. Messages sent from the form will appear here."
          : "You haven't sent any messages from this account yet."
      }</p>`;
      return;
    }

    inquiriesList.innerHTML = items
      .map((item) => {
        const replyUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
          item.senderEmail || ""
        )}&su=${encodeURIComponent(`Re: ${item.subject || "Portfolio Inquiry"}`)}`;
        const statusLabel = item.status === "read" ? "read" : "new";
        const toggleBtn = isOwner
          ? `<button type="button" class="inquiry-action" data-toggle-id="${escapeHtml(item.id)}" data-next-status="${statusLabel === "read" ? "new" : "read"}">${statusLabel === "read" ? "Mark unread" : "Mark read"}</button>`
          : "";
        const replyBtn = isOwner && item.senderEmail
          ? `<a href="${escapeHtml(replyUrl)}" target="_blank" rel="noopener noreferrer" class="inquiry-action">Reply in Gmail ↗</a>`
          : "";
        return `
          <article class="inquiry-card">
            <div class="inquiry-top">
              <h4 class="inquiry-subject">${escapeHtml(item.subject || "Portfolio Inquiry")}</h4>
              <span class="inquiry-status ${statusLabel}">${escapeHtml(statusLabel)}</span>
            </div>
            <p class="inquiry-meta">${escapeHtml(item.senderName || "Visitor")} &middot; ${escapeHtml(item.senderEmail || "")} &middot; ${escapeHtml(formatInquiryTime(item.createdAt))}</p>
            <p class="inquiry-body">${escapeHtml(item.message || "")}</p>
            <div class="inquiry-actions">
              ${replyBtn}
              ${toggleBtn}
              <button type="button" class="inquiry-action danger" data-delete-id="${escapeHtml(item.id)}">Delete</button>
            </div>
          </article>
        `;
      })
      .join("");

    inquiriesList.querySelectorAll("[data-toggle-id]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const id = btn.getAttribute("data-toggle-id");
        const nextStatus = btn.getAttribute("data-next-status");
        try {
          await cloud.setInquiryStatus(id, nextStatus);
          showToast(nextStatus === "read" ? "Marked as read" : "Marked as unread");
        } catch (err) {
          showToast("Could not update status.");
        }
      });
    });

    inquiriesList.querySelectorAll("[data-delete-id]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const id = btn.getAttribute("data-delete-id");
        try {
          await cloud.deleteInquiry(id);
          showToast("Message deleted");
        } catch (err) {
          showToast("Could not delete message.");
        }
      });
    });
  }

  let cloudBound = false;
  let cloudPollTimer = null;
  let signInInFlight = false;

  function formatAuthError(code, fallbackMsg) {
    if (code === "auth/popup-blocked") return "Popup blocked by your browser — allow popups for this site or use 'Open in Browser to Sign In'.";
    if (code === "auth/popup-closed-by-user") return "Sign-in window was closed before completing.";
    if (code === "auth/cancelled-popup-request") return "Another sign-in window is already open — please try again.";
    if (code === "auth/unauthorized-domain") return "This domain is not yet authorized for sign-in (wait ~60s and reload).";
    if (code === "auth/network-request-failed") return "Network error reaching Google Sign-In — check your connection or ad/tracker blocker.";
    return fallbackMsg || `Sign-in failed (${code || "unknown error"}).`;
  }

  function bindCloudAccount() {
    if (cloudBound) return true;
    const cloud = window.PortfolioCloud;
    if (!cloud || !cloud.isAvailable()) return false;

    cloudBound = true;
    if (cloudPollTimer) {
      clearInterval(cloudPollTimer);
      cloudPollTimer = null;
    }

    if (accountBar) accountBar.hidden = false;

    if (cloud.isEmbeddedFrame()) {
      showPopupFallback(cloud);
    }

    cloud.onAuthChange((user, isOwner) => {
      if (!user) {
        if (accountText) {
          accountText.textContent = "Sign in with Google to view your inbox or sent messages.";
        }
        if (googleSignInBtn) googleSignInBtn.hidden = false;
        if (googleSignOutBtn) googleSignOutBtn.hidden = true;
        if (inquiriesPanel) inquiriesPanel.hidden = true;
        return;
      }

      if (popupFallback) popupFallback.hidden = true;
      if (formStatus && formStatus.classList.contains("error")) {
        formStatus.hidden = true;
      }
      if (accountText) {
        const label = isOwner ? "Owner inbox unlocked" : "Signed in";
        accountText.innerHTML = `${label} as <strong>${escapeHtml(user.email || user.displayName || "Account")}</strong>`;
      }
      if (googleSignInBtn) googleSignInBtn.hidden = true;
      if (googleSignOutBtn) googleSignOutBtn.hidden = false;

      if (nameInput && !nameInput.value.trim() && user.displayName) {
        nameInput.value = user.displayName;
      }
      if (emailInput && !emailInput.value.trim() && user.email) {
        emailInput.value = user.email;
      }
      syncDraftLinks();
    });

    cloud.onInquiriesChange(renderInquiries);

    googleSignInBtn?.addEventListener("click", async () => {
      if (signInInFlight) return;
      signInInFlight = true;
      googleSignInBtn.disabled = true;
      try {
        await cloud.signIn();
      } catch (err) {
        const code = err?.code || "";
        const friendly = formatAuthError(code, err?.message);
        if (
          [
            "auth/popup-blocked",
            "auth/popup-closed-by-user",
            "auth/cancelled-popup-request",
            "auth/unauthorized-domain"
          ].includes(code)
        ) {
          showPopupFallback(cloud);
        }
        setStatus("notice", escapeHtml(friendly));
        showToast(friendly);
      } finally {
        signInInFlight = false;
        googleSignInBtn.disabled = false;
      }
    });

    googleSignOutBtn?.addEventListener("click", async () => {
      await cloud.signOut();
      showToast("Signed out");
    });

    return true;
  }

  function startCloudBinding() {
    if (bindCloudAccount()) return;
    let attempts = 0;
    cloudPollTimer = setInterval(() => {
      attempts += 1;
      if (bindCloudAccount() || attempts >= 40) {
        clearInterval(cloudPollTimer);
        cloudPollTimer = null;
      }
    }, 250);
  }

  form?.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!validateForm()) {
      setStatus("error", "Please complete the highlighted fields before sending.");
      return;
    }

    // Check honeypot
    const honey = form.querySelector('[name="_honey"]');
    if (honey && honey.value) return;

    syncDraftLinks();
    setLoading(true);
    formStatus.hidden = true;

    const entry = {
      senderName: nameInput.value.trim(),
      senderEmail: emailInput.value.trim(),
      subject: subjectInput.value.trim(),
      message: bodyInput.value.trim()
    };

    const gmailHref = openGmailLink?.href || `mailto:${GMAIL_ADDRESS}`;
    const cloud = window.PortfolioCloud;

    // Cloud path: Google Sign-In on demand + persistent inbox save
    if (cloud && cloud.isAvailable()) {
      try {
        await cloud.submitInquiry(entry);
        setStatus(
          "success",
          `Message saved to Satwik's inbox. Thank you, <strong>${escapeHtml(
            entry.senderName
          )}</strong>! Want an instant email copy too? <a class="status-inline-link" href="${escapeHtml(
            gmailHref
          )}" target="_blank" rel="noopener noreferrer">Open in Gmail ↗</a>`
        );
        showToast("Message sent!");
        form.reset();
        topicChips.forEach((c) => c.classList.remove("active"));
        const user = cloud.getCurrentUser();
        if (user) {
          if (nameInput && user.displayName) nameInput.value = user.displayName;
          if (emailInput && user.email) emailInput.value = user.email;
        }
        syncDraftLinks();
      } catch (err) {
        const code = err?.code || "";
        const friendly = formatAuthError(code, err?.message);
        if (
          [
            "auth/popup-blocked",
            "auth/popup-closed-by-user",
            "auth/cancelled-popup-request",
            "auth/unauthorized-domain"
          ].includes(code)
        ) {
          showPopupFallback(cloud);
        }
        setStatus(
          "notice",
          `${escapeHtml(
            friendly
          )} Your exact draft is preserved — click <strong>Open in Gmail ↗</strong> or <strong>Default Mail App</strong> below anytime.`
        );
      } finally {
        setLoading(false);
      }
      return;
    }

    // Fallback for static GitHub Pages / file:// preview
    const payload = {
      name: entry.senderName,
      email: entry.senderEmail,
      _subject: `[Portfolio] ${entry.subject}`,
      message: entry.message,
      _replyto: entry.senderEmail,
      _template: "table",
      _captcha: "false"
    };

    try {
      const response = await fetch(FORMSUBMIT_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify(payload)
      });

      const data = await response.json().catch(() => ({}));
      const okFlag = data.success === true || data.success === "true";
      const messageText = String(data.message || "");

      if (response.ok && okFlag) {
        setStatus(
          "success",
          `Message sent to <strong>${escapeHtml(GMAIL_ADDRESS)}</strong>. Thank you, ${escapeHtml(
            payload.name
          )} — Satwik will reply to ${escapeHtml(payload.email)}.`
        );
        showToast("Message delivered to Gmail!");
        form.reset();
        topicChips.forEach((c) => c.classList.remove("active"));
        syncDraftLinks();
      } else if (/activate|confirm/i.test(messageText)) {
        setStatus(
          "notice",
          `Direct email delivery needs a one-time activation click inside <strong>${escapeHtml(
            GMAIL_ADDRESS
          )}</strong>. Click <strong>Open in Gmail ↗</strong> below to deliver your exact draft right away.`
        );
      } else {
        setStatus(
          "notice",
          `Could not complete automatic sending right now (${escapeHtml(
            messageText || "service unavailable"
          )}). Click <strong>Open in Gmail ↗</strong> or <strong>Default Mail App</strong> below — your message is pre-filled.`
        );
      }
    } catch (err) {
      setStatus(
        "notice",
        `Network or browser restriction prevented automatic sending. Your exact message is ready — click <strong>Open in Gmail ↗</strong> or <strong>Copy Message</strong> below.`
      );
    } finally {
      setLoading(false);
    }
  });

  // Init
  updateFilterCounts();
  renderProjects("all");
  syncDraftLinks();
  startCloudBinding();
})();
