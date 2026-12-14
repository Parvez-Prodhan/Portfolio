(function () {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const { profile, skills, projects } = data;
  const $ = (id) => document.getElementById(id);
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function showToast(message) {
    const toast = $("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  function renderProjectVisual(project) {
    if (project.visualType === "video") {
      return `
        <div class="mockup-frame">
          <div class="mockup-bars">
            <span></span><span></span><span></span>
            <span style="width:auto;height:auto;background:none;font-family:var(--font-mono);font-size:0.62rem;color:#f3c07c;margin-left:auto;">Gemini 3.5 Flash-Lite</span>
          </div>
          <div class="video-mockup-grid">
            <div class="video-wave-box">
              <div style="font-size:0.65rem;color:#f5f0e8;margin-bottom:4px;">Long Video Upload</div>
              <div style="height:6px;border-radius:99px;background:rgba(245,240,232,0.12);overflow:hidden;">
                <div style="width:76%;height:100%;background:linear-gradient(90deg,#e88b4c,#f3c07c);"></div>
              </div>
              <div style="font-family:var(--font-mono);font-size:0.58rem;color:#aba397;margin-top:6px;">Select Shorts: 5 Clips</div>
            </div>
            <div class="shorts-stack">
              <div class="short-pill">#1</div>
              <div class="short-pill">#2</div>
              <div class="short-pill">#3</div>
            </div>
          </div>
        </div>
      `;
    }

    if (project.visualType === "ml") {
      return `
        <div class="mockup-frame">
          <div class="mockup-bars">
            <span></span><span></span><span></span>
            <span style="width:auto;height:auto;background:none;font-family:var(--font-mono);font-size:0.62rem;color:#9be7d8;margin-left:auto;">F1-Score Benchmark</span>
          </div>
          <div class="ml-bench-list">
            <div class="ml-bench-row">
              <span>Trad. ML</span>
              <div class="ml-bar"><div style="width:78%;background:#aba397;"></div></div>
            </div>
            <div class="ml-bench-row">
              <span>CNN</span>
              <div class="ml-bar"><div style="width:86%;background:#e88b4c;"></div></div>
            </div>
            <div class="ml-bench-row">
              <span>BiLSTM</span>
              <div class="ml-bar"><div style="width:90%;background:#f3c07c;"></div></div>
            </div>
            <div class="ml-bench-row">
              <span>BERT</span>
              <div class="ml-bar"><div style="width:96%;background:#36b59d;"></div></div>
            </div>
          </div>
        </div>
      `;
    }

    if (project.visualType === "carrent") {
      return `
        <div class="mockup-frame">
          <div class="mockup-bars">
            <span></span><span></span><span></span>
            <span style="width:auto;height:auto;background:none;font-family:var(--font-mono);font-size:0.62rem;color:#f3c07c;margin-left:auto;">Admin Dashboard</span>
          </div>
          <div class="carrent-kpi-grid">
            <div class="carrent-kpi">
              <div class="carrent-kpi-num">24</div>
              <div class="carrent-kpi-lbl">Cars Rented</div>
            </div>
            <div class="carrent-kpi">
              <div class="carrent-kpi-num">68</div>
              <div class="carrent-kpi-lbl">Total Orders</div>
            </div>
            <div class="carrent-kpi">
              <div class="carrent-kpi-num">12</div>
              <div class="carrent-kpi-lbl">Available</div>
            </div>
          </div>
        </div>
      `;
    }

    return `
      <div class="mockup-frame">
        <div class="mockup-bars">
          <span></span><span></span><span></span>
          <span style="width:auto;height:auto;background:none;font-family:var(--font-mono);font-size:0.62rem;color:#9be7d8;margin-left:auto;">94% Match</span>
        </div>
        <div class="travel-mockup-cards">
          <div class="travel-avatar-card">
            <div style="font-weight:600;color:#9be7d8;">Solo Traveler A</div>
            <div style="color:#aba397;font-size:0.6rem;">Destination • Dates</div>
          </div>
          <div class="travel-dot-route"></div>
          <div class="travel-avatar-card">
            <div style="font-weight:600;color:#f3c07c;">Travel Buddy B</div>
            <div style="color:#aba397;font-size:0.6rem;">Shared Interests</div>
          </div>
        </div>
      </div>
    `;
  }

  function bindTiltCards(root = document) {
    if (reducedMotion) return;
    root.querySelectorAll(".tilt-card").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const px = x / rect.width - 0.5;
        const py = y / rect.height - 0.5;
        const maxTilt = card.classList.contains("contact-wrapper") ? 3 : 7;
        card.style.setProperty("--mouse-x", `${x}px`);
        card.style.setProperty("--mouse-y", `${y}px`);
        card.style.transform = `perspective(1000px) rotateX(${(-py * maxTilt).toFixed(2)}deg) rotateY(${(px * maxTilt).toFixed(2)}deg) translateY(-4px)`;
      });
      card.addEventListener("pointerleave", () => {
        card.style.transform = "";
      });
    });
  }

  function hydrateProfile() {
    document.title = `${profile.fullName} — Portfolio`;
    $("brand-name").textContent = profile.name;
    $("hero-name").textContent = profile.name;
    $("hero-headline").textContent = profile.headline;
    $("hero-subheadline").textContent = profile.subheadline;
    $("footer-name").textContent = profile.fullName;
    $("footer-year").textContent = new Date().getFullYear();

    ["nav-cv-btn", "hero-cv-download", "contact-cv-download", "modal-cv-download"].forEach((id) => {
      const el = $(id);
      if (el) {
        el.href = profile.cvPath;
        el.setAttribute("download", profile.cvFileName);
      }
    });

    ["contact-linkedin", "footer-linkedin"].forEach((id) => {
      const el = $(id);
      if (el) el.href = profile.linkedin;
    });

    ["contact-github", "footer-github"].forEach((id) => {
      const el = $(id);
      if (el) el.href = profile.github;
    });

    $("contact-email-link").href = `mailto:${profile.email}`;
    $("footer-email").href = `mailto:${profile.email}`;
    $("contact-email-value").textContent = profile.email;
    $("contact-linkedin-label").textContent = "linkedin.com/in/parvez-pradhan-07396b330";
    $("contact-github-label").textContent = profile.github.replace(/^https?:\/\//, "");
  }

  function hydrateAboutAndSkills() {
    $("about-title").textContent = profile.aboutTitle;
    const paragraphsHtml = profile.aboutParagraphs.map((p) => `<p>${p}</p>`).join("");
    const educationHtml = `
      <div class="edu-block">
        <h3>Education</h3>
        ${profile.education
          .map(
            (ed) => `
          <div class="edu-item">
            <div>
              <strong>${ed.school}</strong>
              <div class="edu-degree">${ed.degree}</div>
            </div>
            <span class="edu-period">${ed.period}</span>
          </div>
        `
          )
          .join("")}
      </div>
    `;
    $("about-paragraphs").innerHTML = paragraphsHtml + educationHtml;

    $("skills-grid").innerHTML = skills
      .map(
        (group) => `
        <div class="skill-card glass-card reveal visible">
          <h3>${group.category}</h3>
          <div class="skill-pills">
            ${group.items.map((item) => `<span class="skill-pill">${item}</span>`).join("")}
          </div>
        </div>
      `
      )
      .join("");
  }

  function renderProjects() {
    const projectsGrid = $("projects-grid");
    projectsGrid.innerHTML = projects
      .map(
        (p) => `
        <article class="project-card glass-card tilt-card reveal" data-project-id="${p.id}" tabindex="0" role="button" aria-label="View details for ${p.title}">
          <div class="project-visual" style="background: linear-gradient(145deg, ${p.accent}24, ${p.accentSecondary}14);">
            <span class="project-category-badge">${p.category}</span>
            ${renderProjectVisual(p)}
          </div>
          <div class="project-body">
            <h3 class="project-title">${p.title}</h3>
            <div class="project-subtitle">${p.subtitle}</div>
            <p class="project-desc">${p.shortDescription}</p>
            <div class="tech-tags">
              ${p.techStack.map((t) => `<span class="tech-tag">${t}</span>`).join("")}
            </div>
            <div class="project-footer">
              <span>Inspect Details →</span>
              <a href="${p.githubUrl}" target="_blank" rel="noopener noreferrer" class="icon-link" onclick="event.stopPropagation()">GitHub ↗</a>
            </div>
          </div>
        </article>
      `
      )
      .join("");

    bindTiltCards(projectsGrid);
  }

  function initModals() {
    const projectModal = $("project-modal");
    const modalBody = $("modal-body");
    const cvModal = $("cv-modal");
    const projectsGrid = $("projects-grid");

    $("cv-preview-content").innerHTML = `
      <div style="display:flex;flex-wrap:wrap;gap:0.55rem;margin-bottom:1rem;">
        <a href="mailto:${profile.email}" class="btn btn-sm btn-secondary">Email: ${profile.email}</a>
        <a href="${profile.linkedin}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-secondary">LinkedIn ↗</a>
        <a href="${profile.github}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-secondary">GitHub ↗</a>
      </div>
      <img src="assets/cv-original.jpg" alt="${profile.fullName} CV" style="width:100%;height:auto;border-radius:10px;display:block;border:1px solid var(--border);" />
    `;

    function openProjectModal(projectId) {
      const project = projects.find((p) => p.id === projectId);
      if (!project) return;
      modalBody.innerHTML = `
        <span class="mono-tag">${project.category}</span>
        <h2 id="modal-title" style="margin:0.25rem 0 0.25rem;font-family:var(--font-display);font-size:1.75rem;">${project.title}</h2>
        <p style="margin:0 0 1rem;color:var(--accent-2);font-weight:500;">${project.subtitle}</p>
        <p style="color:var(--text-muted);margin:0 0 1.2rem;">${project.fullDescription}</p>
        <h4 style="margin:0 0 0.5rem;font-family:var(--font-display);">Key Highlights</h4>
        <ul class="modal-highlights">
          ${project.highlights.map((h) => `<li>${h}</li>`).join("")}
        </ul>
        <div class="tech-tags">
          ${project.techStack.map((t) => `<span class="tech-tag">${t}</span>`).join("")}
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:0.75rem;margin-top:1.4rem;">
          <a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">View on GitHub ↗</a>
          ${project.liveUrl && project.liveUrl !== "#" ? `<a href="${project.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">Live Demo ↗</a>` : ""}
        </div>
      `;
      projectModal.classList.add("open");
      projectModal.setAttribute("aria-hidden", "false");
    }

    function closeModal(modalEl) {
      modalEl.classList.remove("open");
      modalEl.setAttribute("aria-hidden", "true");
    }

    projectsGrid.addEventListener("click", (e) => {
      const card = e.target.closest("[data-project-id]");
      if (card) openProjectModal(card.dataset.projectId);
    });

    projectsGrid.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        const card = e.target.closest("[data-project-id]");
        if (card) {
          e.preventDefault();
          openProjectModal(card.dataset.projectId);
        }
      }
    });

    $("modal-close").addEventListener("click", () => closeModal(projectModal));
    projectModal.addEventListener("click", (e) => {
      if (e.target === projectModal) closeModal(projectModal);
    });

    const openCvModal = () => {
      cvModal.classList.add("open");
      cvModal.setAttribute("aria-hidden", "false");
    };

    $("preview-cv-btn").addEventListener("click", openCvModal);
    $("cv-modal-close").addEventListener("click", () => closeModal(cvModal));
    cvModal.addEventListener("click", (e) => {
      if (e.target === cvModal) closeModal(cvModal);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeModal(projectModal);
        closeModal(cvModal);
      }
    });
  }

  function initNavigationAndScroll() {
    const navbar = $("navbar");
    const menuBtn = $("mobile-menu-btn");
    const navLinks = $("nav-links");

    window.addEventListener("scroll", () => {
      navbar.classList.toggle("scrolled", window.scrollY > 18);
    });

    menuBtn.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });

    const revealEls = document.querySelectorAll(".reveal");
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const delay = Number(entry.target.dataset.delay || 0);
            setTimeout(() => entry.target.classList.add("visible"), delay);
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    revealEls.forEach((el) => revealObserver.observe(el));

    $("contact-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("sender-name").value.trim();
      const email = $("sender-email").value.trim();
      const message = $("sender-message").value.trim();
      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
      showToast("Opening your email client...");
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    });
  }

  hydrateProfile();
  hydrateAboutAndSkills();
  renderProjects();
  bindTiltCards(document);
  initModals();
  initNavigationAndScroll();
})();
