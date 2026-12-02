/* =========================================================================
   CREA SKILL INSTITUTE — SHARED COMPONENTS, BROCHURE DOWNLOAD & RENDERERS
   ========================================================================= */

(function () {
  const BASE = window.CREA_BASE || "";
  const currentFile = window.location.pathname.split("/").pop() || "index.html";

  const logoSVG = `
    <svg width="24" height="24" viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <path d="M5 9L14 4L23 9V19L14 24L5 19V9Z" stroke="#5EEAD4" stroke-width="2.2"/>
      <path d="M10 14L13 17L19 11" stroke="#FFFFFF" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  `;

  function link(path) {
    return BASE + path;
  }

  function active(file) {
    return !BASE && currentFile === file ? "active" : "";
  }

  function renderHeader() {
    const mount = document.getElementById("site-header-mount");
    if (!mount) return;
    const inst = window.CREA_SKILL_DATA.institute;

    mount.innerHTML = `
      <div class="top-bar">
        <div class="container top-bar-inner">
          <div class="top-bar-left">
            <span class="batch-pill">NEW BATCHES ENROLLING • 2026–27</span>
            <span>Industry-Aligned Practical Training • Demo Showcase</span>
          </div>
          <div class="top-bar-right">
            <a href="tel:+912000008400">📞 ${inst.phone}</a>
            <a href="https://wa.me/${inst.whatsapp}?text=Hello%20Crea%20Skill%20Institute%2C%20I%20would%20like%20course%20and%20batch%20details." target="_blank" rel="noopener">💬 WhatsApp Enquiry</a>
          </div>
        </div>
      </div>

      <header class="site-header" id="siteHeader">
        <div class="container nav-inner">
          <a href="${link('index.html')}" class="brand" aria-label="Crea Skill Institute Home">
            <div class="brand-mark">${logoSVG}</div>
            <div class="brand-text">
              <span class="brand-name">Crea Skill Institute</span>
              <span class="brand-sub">Career & Tech Education</span>
            </div>
          </a>

          <nav class="nav-links" aria-label="Main Navigation">
            <div class="nav-item"><a class="nav-link ${active('index.html')}" href="${link('index.html')}">Home</a></div>

            <div class="nav-item">
              <a class="nav-link" href="${link('programs.html')}">Programs ▾</a>
              <div class="dropdown-menu">
                <a class="dropdown-link ${active('programs.html')}" href="${link('programs.html')}">All Training Programs (16)</a>
                <a class="dropdown-link ${active('technology.html')}" href="${link('technology.html')}">Technology Programs (8)</a>
                <a class="dropdown-link ${active('digital-skills.html')}" href="${link('digital-skills.html')}">Digital & Creative Skills (4)</a>
                <a class="dropdown-link ${active('vocational.html')}" href="${link('vocational.html')}">Vocational & Professional (4)</a>
              </div>
            </div>

            <div class="nav-item">
              <a class="nav-link" href="${link('about.html')}">Institute ▾</a>
              <div class="dropdown-menu">
                <a class="dropdown-link ${active('about.html')}" href="${link('about.html')}">About Institute</a>
                <a class="dropdown-link ${active('trainers.html')}" href="${link('trainers.html')}">Expert Trainers</a>
                <a class="dropdown-link ${active('projects.html')}" href="${link('projects.html')}">Student Projects</a>
                <a class="dropdown-link ${active('certifications.html')}" href="${link('certifications.html')}">Certifications</a>
              </div>
            </div>

            <div class="nav-item"><a class="nav-link ${active('career-support.html')}" href="${link('career-support.html')}">Career Support</a></div>
            <div class="nav-item"><a class="nav-link ${active('admissions.html')}" href="${link('admissions.html')}">Admissions</a></div>
            <div class="nav-item"><a class="nav-link ${active('blog.html')}" href="${link('blog.html')}">Resources</a></div>
            <div class="nav-item"><a class="nav-link ${active('contact.html')}" href="${link('contact.html')}">Contact</a></div>
          </nav>

          <div class="nav-actions">
            <a href="${link('programs.html')}" class="btn btn-outline btn-sm">Explore Courses</a>
            <a href="${link('admissions.html')}#enquiry" class="btn btn-primary btn-sm">Enquire Now</a>
            <button type="button" class="mobile-toggle" id="mobileMenuOpen" aria-label="Open menu">☰</button>
          </div>
        </div>
      </header>

      <div class="mobile-drawer" id="mobileDrawer" aria-hidden="true">
        <div class="mobile-drawer-panel">
          <div class="mobile-drawer-header">
            <strong>Crea Skill Institute</strong>
            <button type="button" class="btn btn-sm btn-outline" id="mobileMenuClose" aria-label="Close menu">✕</button>
          </div>
          <a class="mobile-nav-link" href="${link('index.html')}">Home</a>
          <div class="mobile-section-label">Training Tracks</div>
          <a class="mobile-nav-link" href="${link('programs.html')}">All Training Programs (16)</a>
          <a class="mobile-nav-link" href="${link('technology.html')}">Technology Programs</a>
          <a class="mobile-nav-link" href="${link('digital-skills.html')}">Digital Skills</a>
          <a class="mobile-nav-link" href="${link('vocational.html')}">Vocational Training</a>
          <div class="mobile-section-label">Learning & Outcomes</div>
          <a class="mobile-nav-link" href="${link('about.html')}">About Institute</a>
          <a class="mobile-nav-link" href="${link('trainers.html')}">Trainers</a>
          <a class="mobile-nav-link" href="${link('projects.html')}">Student Projects</a>
          <a class="mobile-nav-link" href="${link('certifications.html')}">Certifications</a>
          <a class="mobile-nav-link" href="${link('career-support.html')}">Career Support</a>
          <div class="mobile-section-label">Admissions & Info</div>
          <a class="mobile-nav-link" href="${link('admissions.html')}">Admissions & Batches</a>
          <a class="mobile-nav-link" href="${link('blog.html')}">Blog & Resources</a>
          <a class="mobile-nav-link" href="${link('contact.html')}">Contact</a>
        </div>
      </div>
    `;
  }

  function renderFooter() {
    const mount = document.getElementById("site-footer-mount");
    if (!mount) return;
    const inst = window.CREA_SKILL_DATA.institute;

    mount.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div>
              <a href="${link('index.html')}" class="brand" style="margin-bottom:14px;">
                <div class="brand-mark">${logoSVG}</div>
                <div class="brand-text">
                  <span class="brand-name" style="color:#FFFFFF;">Crea Skill Institute</span>
                  <span class="brand-sub" style="color:#5EEAD4;">Industry-Ready Training</span>
                </div>
              </a>
              <p style="font-size:0.9rem; line-height:1.7; margin-bottom:16px;">
                ${inst.tagline} Hands-on skill development, technology bootcamps, digital skills, and vocational programs built around real projects.
              </p>
              <button type="button" class="btn btn-teal btn-sm" data-download-brochure="all">⬇ Download Full Brochure</button>
            </div>

            <div>
              <h4>Training Categories</h4>
              <div class="footer-links">
                <a href="${link('programs.html')}">All 16 Programs & Comparison</a>
                <a href="${link('technology.html')}">Technology Programs</a>
                <a href="${link('digital-skills.html')}">Creative & Digital Skills</a>
                <a href="${link('vocational.html')}">Vocational & Professional</a>
                <a href="${link('certifications.html')}">Certifications</a>
              </div>
            </div>

            <div>
              <h4>Student Success</h4>
              <div class="footer-links">
                <a href="${link('about.html')}">About Institute</a>
                <a href="${link('trainers.html')}">Expert Trainers</a>
                <a href="${link('projects.html')}">Student Project Showcase</a>
                <a href="${link('career-support.html')}">Career Support</a>
                <a href="${link('admissions.html')}">Admissions & Batches</a>
              </div>
            </div>

            <div>
              <h4>Resources & Contact</h4>
              <div class="footer-links">
                <a href="${link('blog.html')}">Blog & Career Guides</a>
                <a href="${link('contact.html')}">Contact Us</a>
                <span style="margin-top:6px;">📍 ${inst.address}</span>
                <span>📞 ${inst.phone}</span>
                <span>✉️ ${inst.email}</span>
              </div>
            </div>
          </div>

          <div class="footer-bottom">
            <span>© 2026 Crea Skill Institute. All Rights Reserved.</span>
            <span>Practical Skills • Real Projects • Career Readiness</span>
          </div>
        </div>
      </footer>

      <a class="whatsapp-float" href="https://wa.me/${inst.whatsapp}?text=Hello%20Crea%20Skill%20Institute%2C%20I%20would%20like%20to%20enquire%20about%20a%20training%20program." target="_blank" rel="noopener" aria-label="WhatsApp Course Enquiry">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.6 5.95L0 24l6.33-1.66a11.87 11.87 0 0 0 5.73 1.46h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42Zm-8.46 18.3h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.76.98 1-3.66-.24-.38a9.88 9.88 0 0 1-1.52-5.24c0-5.46 4.44-9.9 9.91-9.9 2.65 0 5.14 1.03 7.01 2.9a9.85 9.85 0 0 1 2.9 7c0 5.46-4.44 9.9-9.9 9.9Zm5.43-7.42c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.65-2.05-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z"/></svg>
        <span>WhatsApp Enquiry</span>
      </a>
    `;
  }

  function initUI() {
    const header = document.getElementById("siteHeader");
    window.addEventListener("scroll", () => {
      if (header) header.classList.toggle("scrolled", window.scrollY > 12);
    });

    const drawer = document.getElementById("mobileDrawer");
    const openBtn = document.getElementById("mobileMenuOpen");
    const closeBtn = document.getElementById("mobileMenuClose");
    const setOpen = (state) => {
      if (!drawer) return;
      drawer.classList.toggle("open", state);
      drawer.setAttribute("aria-hidden", String(!state));
    };
    if (openBtn) openBtn.addEventListener("click", () => setOpen(true));
    if (closeBtn) closeBtn.addEventListener("click", () => setOpen(false));
    if (drawer) drawer.addEventListener("click", (e) => { if (e.target === drawer) setOpen(false); });

    document.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-download-brochure]");
      if (btn) {
        downloadBrochure(btn.getAttribute("data-download-brochure"));
      }
    });
  }

  window.bindAccordions = function (root = document) {
    root.querySelectorAll(".accordion-trigger").forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const item = trigger.closest(".accordion-item");
        const panel = item.querySelector(".accordion-panel");
        const isOpen = item.classList.contains("open");
        root.querySelectorAll(".accordion-item.open").forEach((el) => {
          el.classList.remove("open");
          el.querySelector(".accordion-panel").style.maxHeight = null;
        });
        if (!isOpen) {
          item.classList.add("open");
          panel.style.maxHeight = panel.scrollHeight + "px";
        }
      });
    });
  };

  window.bindValidatedForm = function (formId, statusId, msgBuilder) {
    const form = document.getElementById(formId);
    if (!form) return;
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let valid = true;
      form.querySelectorAll("[required]").forEach((f) => {
        const v = f.value.trim();
        let ok = v.length > 0;
        if (ok && f.type === "email") ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
        if (ok && f.type === "tel") ok = /^[0-9+\-\s]{10,15}$/.test(v);
        f.closest(".form-group").classList.toggle("has-error", !ok);
        f.classList.toggle("error", !ok);
        if (!ok) valid = false;
      });
      if (!valid) return;
      const status = document.getElementById(statusId);
      if (status) {
        status.textContent = msgBuilder(form);
        status.className = "alert-box success";
        status.style.display = "block";
      }
      form.reset();
    });
  };

  // Downloadable Course Brochure Generator
  function downloadBrochure(courseId) {
    const D = window.CREA_SKILL_DATA;
    const inst = D.institute;
    const selected = courseId && courseId !== "all"
      ? D.courses.filter((c) => c.id === courseId)
      : D.courses;

    const title = selected.length === 1
      ? `${selected[0].name} — Course Brochure`
      : "Crea Skill Institute — Complete Program Catalog (2026–27)";

    const sections = selected.map((c) => `
      <div style="border:1px solid #cbd5e1; border-radius:12px; padding:20px; margin-bottom:20px; page-break-inside:avoid;">
        <span style="background:#EFF6FF; color:#2563EB; padding:3px 10px; border-radius:999px; font-size:12px; font-weight:700;">${c.trackLabel}</span>
        <h2 style="color:#102A43; margin:8px 0 6px;">${c.name}</h2>
        <p style="margin:0 0 10px;"><strong>Duration:</strong> ${c.duration} | <strong>Skill Level:</strong> ${c.skillLevel} | <strong>Mode:</strong> ${c.mode}</p>
        <p style="margin:0 0 10px;"><strong>Eligibility:</strong> ${c.eligibility}</p>
        <p style="color:#334155;">${c.overview}</p>
        <h4 style="color:#102A43; margin:12px 0 6px;">Curriculum Modules</h4>
        <ul>${c.curriculum.map((m) => `<li>${m}</li>`).join("")}</ul>
        <h4 style="color:#102A43; margin:12px 0 6px;">Practical Projects</h4>
        <ul>${c.projects.map((p) => `<li>${p}</li>`).join("")}</ul>
        <p style="margin-top:10px;"><strong>Tools & Technologies:</strong> ${c.tools.join(", ")}</p>
      </div>
    `).join("");

    const html = `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><title>${title}</title>
    <style>body{font-family:Segoe UI,Arial,sans-serif;color:#243447;max-width:860px;margin:36px auto;padding:0 24px;line-height:1.6;}h1{color:#102A43;}</style>
    </head><body>
      <h1>${inst.name}</h1>
      <p><strong>${inst.tagline}</strong></p>
      <p>📍 ${inst.address} | 📞 ${inst.phone} | ✉️ ${inst.email}</p>
      <hr style="margin:18px 0; border:0; border-top:2px solid #14B8A6;"/>
      ${sections}
    </body></html>`;

    const blob = new Blob([html], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = selected.length === 1
      ? `Crea-Skill-${selected[0].id}-Brochure.html`
      : "Crea-Skill-Institute-All-Programs-Brochure.html";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  // Shared Individual Course Page Renderer
  window.renderCoursePage = function (courseId) {
    const mount = document.getElementById("courseDetailMount");
    if (!mount) return;
    const D = window.CREA_SKILL_DATA;
    const c = D.courses.find((x) => x.id === courseId) || D.courses[0];
    const trainer = D.trainers.find((t) => t.id === c.trainerId) || D.trainers[0];

    document.title = `${c.name} Course | Crea Skill Institute`;

    mount.innerHTML = `
      <section class="page-banner">
        <div class="container">
          <div class="breadcrumb">
            <a href="${link('index.html')}">Home</a> /
            <a href="${link('programs.html')}">Training Programs</a> /
            <span>${c.name}</span>
          </div>
          <span class="eyebrow teal">${c.trackLabel} Track</span>
          <h1>${c.name}</h1>
          <p>${c.overview}</p>
          <div style="display:flex; flex-wrap:wrap; gap:12px; margin-top:22px;">
            <a href="${link('admissions.html')}?course=${c.id}#enquiry" class="btn btn-primary">Enquire for ${c.name} →</a>
            <button type="button" class="btn btn-white" data-download-brochure="${c.id}">⬇ Download Course Brochure</button>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <!-- Key Specs Bar -->
          <div class="grid-4" style="margin-bottom:42px;">
            <div class="card"><span class="eyebrow slate">Duration</span><h3>${c.duration}</h3><p>${c.mode}</p></div>
            <div class="card"><span class="eyebrow teal">Skill Level</span><h3>${c.skillLevel}</h3><p>Hands-on guided labs</p></div>
            <div class="card"><span class="eyebrow">Eligibility</span><h3 style="font-size:1rem;">${c.eligibility}</h3></div>
            <div class="card"><span class="eyebrow slate">Certification</span><h3 style="font-size:1rem;">Institute Verified</h3><p>Capstone evaluated</p></div>
          </div>

          <div class="split" style="align-items:start;">
            <div>
              <span class="eyebrow">Structured Syllabus</span>
              <h2 style="margin-bottom:14px;">Course Curriculum</h2>
              <div style="display:grid; gap:12px; margin-bottom:28px;">
                ${c.curriculum.map((mod) => `
                  <div class="card" style="padding:16px 20px; border-left:4px solid var(--secondary);">
                    <strong style="color:var(--primary);">${mod}</strong>
                  </div>
                `).join("")}
              </div>

              <span class="eyebrow teal">Build Your Portfolio</span>
              <h2 style="margin-bottom:12px;">Practical Projects</h2>
              <ul class="check-list">
                ${c.projects.map((p) => `<li>${p}</li>`).join("")}
              </ul>
            </div>

            <div style="display:grid; gap:22px;">
              <div class="card card-media">
                <div class="card-media-img"><img src="${c.img}" alt="${c.name} training at Crea Skill Institute" loading="lazy" /></div>
                <div class="card-media-body">
                  <h3>Tools & Technologies Covered</h3>
                  <div class="tag-row">
                    ${c.tools.map((t) => `<span class="tech-tag">${t}</span>`).join("")}
                  </div>
                  <div class="alert-box info" style="margin-top:8px;">
                    <strong>Certification:</strong> ${c.certification}
                  </div>
                </div>
              </div>

              <div class="card" style="display:flex; gap:16px; align-items:center; flex-wrap:wrap;">
                <img src="${trainer.img}" alt="${trainer.name}" style="width:84px; height:84px; border-radius:14px; object-fit:cover;" loading="lazy" />
                <div style="flex:1;">
                  <span class="eyebrow demo" style="font-size:0.7rem; margin-bottom:6px;">Lead Instructor (Demo)</span>
                  <h3>${trainer.name}</h3>
                  <p style="color:var(--secondary); font-weight:600; font-size:0.86rem;">${trainer.role}</p>
                  <p style="font-size:0.84rem;">${trainer.exp}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="section section-light">
        <div class="container">
          <div class="cta-banner">
            <div>
              <h2>Ready to Start ${c.name}?</h2>
              <p>Speak with an academic counselor for batch timings, fee plans, and career roadmap guidance.</p>
            </div>
            <div style="display:flex; gap:12px; flex-wrap:wrap;">
              <a href="${link('admissions.html')}?course=${c.id}#enquiry" class="btn btn-teal">Enquire Now</a>
              <a href="${link('programs.html')}" class="btn btn-white">Compare With Other Courses</a>
            </div>
          </div>
        </div>
      </section>
    `;
  };

  document.addEventListener("DOMContentLoaded", () => {
    renderHeader();
    renderFooter();
    initUI();
    window.bindAccordions(document);
  });
})();
