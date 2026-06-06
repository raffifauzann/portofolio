(function () {
  "use strict";

  const data = PORTFOLIO;
  const { meta, theme, ui } = data;

  document.documentElement.style.setProperty("--color-accent", theme.accent);
  document.documentElement.style.setProperty("--color-accent-hover", theme.accentHover);
  document.documentElement.style.setProperty("--bs-primary", theme.accent);
  document.documentElement.style.setProperty("--bs-primary-rgb", "10, 102, 194");

  function el(tag, attrs = {}, children = []) {
    const node = document.createElement(tag);
    Object.entries(attrs).forEach(([key, val]) => {
      if (key === "className") node.className = val;
      else if (key === "text") node.textContent = val;
      else if (key === "html") node.innerHTML = val;
      else if (key.startsWith("on") && typeof val === "function") node.addEventListener(key.slice(2).toLowerCase(), val);
      else node.setAttribute(key, val);
    });
    children.forEach((child) => {
      if (child == null) return;
      node.appendChild(typeof child === "string" ? document.createTextNode(child) : child);
    });
    return node;
  }

  function sectionHeader(title, subtitle) {
    return el("div", { className: "section__header reveal text-center mx-auto" }, [
      el("span", { className: "section__eyebrow", text: subtitle }),
      el("h2", { className: "section__title", text: title }),
    ]);
  }

  function getInitials(name) {
    return name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
  }

  function observeReveals() {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    document.querySelectorAll(".reveal, .reveal-scale").forEach((node, i) => {
      node.style.setProperty("--delay", `${(i % 6) * 80}ms`);
      observer.observe(node);
    });
  }

  function initProjectSwiper() {
    const counterEl = document.querySelector(".project-swiper__counter");
    const total = data.projects.items.length;

    const swiper = new Swiper(".project-swiper", {
      slidesPerView: 1,
      spaceBetween: 0,
      speed: 650,
      loop: true,
      grabCursor: true,
      autoplay: { delay: 6000, disableOnInteraction: false, pauseOnMouseEnter: true },
      effect: "slide",
      pagination: { el: ".swiper-pagination", clickable: true, dynamicBullets: true },
      navigation: { nextEl: ".swiper-button-next", prevEl: ".swiper-button-prev" },
      keyboard: { enabled: true },
      a11y: { enabled: true },
      on: {
        init(sw) {
          if (counterEl) counterEl.textContent = `${sw.realIndex + 1} / ${total}`;
        },
        slideChange(sw) {
          if (counterEl) counterEl.textContent = `${sw.realIndex + 1} / ${total}`;
        },
      },
    });

    return swiper;
  }

  function closeMobileNav() {
    const collapse = document.getElementById("nav-menu");
    const instance = bootstrap.Collapse.getInstance(collapse);
    if (instance) instance.hide();
  }

  // ── UI labels ──
  document.querySelector("[data-skip-link]").textContent = ui.skipLink;
  document.querySelector("[data-nav-aria]")?.setAttribute("aria-label", ui.navAria);
  document.querySelector("[data-menu-label]")?.setAttribute("aria-label", ui.openMenu);
  document.querySelector("[data-back-to-top-label]").textContent = ui.backToTop;
  document.getElementById("back-to-top")?.setAttribute("aria-label", ui.backToTop);

  // ── Nav (Bootstrap navbar) ──
  document.querySelector("[data-logo]").textContent = meta.name.split(" ").slice(0, 2).join(" ");
  const navMenu = document.querySelector("[data-nav]");
  data.nav.forEach((item) => {
    navMenu.appendChild(
      el("li", { className: "nav-item" }, [
        el("a", { className: "nav-link nav__link", href: item.href, text: item.label }),
      ])
    );
  });

  // ── Hero ──
  const heroSection = document.querySelector('[data-section="hero"]');
  heroSection.innerHTML = "";
  heroSection.appendChild(
    el("div", { className: "container hero__inner text-center" }, [
      el("div", { className: "hero__visual mx-auto" }, [
        el("div", { className: "hero__avatar-wrap", id: "hero-avatar-wrap" }, [
          el("div", { className: "hero__avatar-ring" }),
          el("div", { className: "hero__avatar" }, [
            meta.profileImage
              ? el("img", { className: "hero__avatar-img", src: meta.profileImage, alt: meta.profileAlt || meta.name, width: "200", height: "200" })
              : el("span", { className: "hero__avatar-initials", text: getInitials(meta.name) }),
          ]),
        ]),
        el("div", { className: "hero__badge", text: meta.title }),
      ]),
      el("div", { className: "hero__content mx-auto" }, [
        el("p", { className: "hero__greeting", text: data.hero.greeting }),
        el("h1", { className: "hero__headline", text: data.hero.headline }),
        el("p", { className: "hero__sub mx-auto", text: data.hero.subheadline }),
        el("div", { className: "hero__cta d-flex flex-wrap justify-content-center gap-3" }, data.hero.cta.map((btn) =>
          el("a", { className: `p-btn p-btn--${btn.variant}`, href: btn.href, text: btn.label })
        )),
        el("div", { className: "hero__stats d-flex flex-wrap justify-content-center" }, data.hero.stats.map((s) =>
          el("div", { className: "hero__stat" }, [
            el("span", { className: "hero__stat-value", text: s.value }),
            el("span", { className: "hero__stat-label", text: s.label }),
          ])
        )),
        el("div", { className: "hero__scroll-hint" }, [
          el("span", { text: "Scroll to explore" }),
          el("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2" }, [
            el("path", { d: "M12 5v14M5 12l7 7 7-7" }),
          ]),
        ]),
      ]),
    ])
  );

  // ── About ──
  document.querySelector('[data-section="about"]').appendChild(
    el("div", { className: "container" }, [
      sectionHeader(data.about.title, data.about.subtitle),
      el("div", { className: "about__prose reveal mx-auto text-center" }, [
        el("p", { className: "about__lead", text: data.about.lead }),
        ...data.about.paragraphs.map((p) => el("p", { className: "about__body", text: p })),
      ]),
    ])
  );

  // ── Skills (Bootstrap grid) ──
  document.querySelector('[data-section="skills"]').appendChild(
    el("div", { className: "container" }, [
      sectionHeader(data.skills.title, data.skills.subtitle),
      el("div", { className: "row row-cols-1 row-cols-lg-3 g-4" }, data.skills.categories.map((cat, i) =>
        el("div", { className: "col" }, [
          el("article", { className: "p-card p-card--skill reveal-scale h-100", style: `--delay:${i * 100}ms` }, [
            el("h3", { className: "p-card__title", text: cat.name }),
            el("ul", { className: "skill-list list-unstyled mb-0" }, cat.items.map((item) =>
              el("li", { className: "skill-list__item", text: item })
            )),
          ]),
        ])
      )),
    ])
  );

  // ── Projects (Swiper carousel) ──
  document.querySelector('[data-section="projects"]').appendChild(
    el("div", { className: "container container--wide" }, [
      sectionHeader(data.projects.title, data.projects.subtitle),
      el("div", { className: "project-swiper-wrap reveal-scale" }, [
        el("div", { className: "swiper project-swiper" }, [
          el("div", { className: "swiper-wrapper" }, data.projects.items.map((proj, i) =>
            el("div", { className: "swiper-slide" }, [
              el("article", { className: "project-slide" }, [
                el("div", { className: "project-slide__media" }, [
                  el("img", { className: "project-slide__image", src: proj.image, alt: proj.name, loading: i === 0 ? "eager" : "lazy" }),
                ]),
                el("div", { className: "project-slide__copy text-center" }, [
                  el("p", { className: "project-slide__tagline", text: proj.tagline }),
                  el("h3", { className: "project-slide__title", text: proj.name }),
                  el("p", { className: "project-slide__desc mx-auto", text: proj.description }),
                  el("div", { className: "tag-list d-flex flex-wrap justify-content-center" }, proj.tags.map((tag) =>
                    el("span", { className: "tag", text: tag })
                  )),
                  el("div", { className: "project-slide__links d-flex flex-wrap justify-content-center gap-3" }, [
                    proj.links.demo ? el("a", { href: proj.links.demo, className: "p-btn p-btn--primary", text: "Learn more", target: "_blank", rel: "noopener" }) : null,
                    proj.links.github ? el("a", { href: proj.links.github, className: "p-btn p-btn--secondary", text: "Source code", target: "_blank", rel: "noopener" }) : null,
                  ]),
                ]),
              ]),
            ])
          )),
          el("div", { className: "swiper-button-prev" }),
          el("div", { className: "swiper-button-next" }),
          el("div", { className: "swiper-pagination" }),
        ]),
        el("span", { className: "project-swiper__counter", text: `1 / ${data.projects.items.length}` }),
      ]),
    ])
  );

  // ── Experience timeline ──
  document.querySelector('[data-section="experience"]').appendChild(
    el("div", { className: "container" }, [
      sectionHeader(data.experience.title, data.experience.subtitle),
      el("div", { className: "timeline" }, data.experience.items.map((exp, i) =>
        el("article", { className: "timeline__item reveal", style: `--delay:${i * 100}ms` }, [
          el("div", { className: "timeline__marker", "aria-hidden": "true" }),
          el("div", { className: "timeline__body" }, [
            el("header", { className: "timeline__header" }, [
              el("time", { className: "timeline__period", text: exp.period }),
              el("h3", { className: "timeline__role", text: exp.role }),
              el("p", { className: "timeline__company mb-0", text: exp.company }),
            ]),
            el("div", { className: "timeline__context" }, [
              el("p", { className: "mb-0", text: exp.description }),
            ]),
          ]),
        ])
      )),
    ])
  );

  // ── Achievements (Bootstrap grid) ──
  document.querySelector('[data-section="achievements"]').appendChild(
    el("div", { className: "container" }, [
      sectionHeader(data.achievements.title, data.achievements.subtitle),
      el("div", { className: "row row-cols-1 row-cols-sm-2 row-cols-lg-3 g-4" }, data.achievements.items.map((item, i) =>
        el("div", { className: "col" }, [
          el("article", { className: "achievement-card reveal-scale h-100", style: `--delay:${(i % 4) * 80}ms` }, [
            el("div", { className: "achievement-card__media" }, [
              el("img", { src: item.image, alt: item.title, loading: "lazy", className: "w-100 h-100 object-fit-cover" }),
            ]),
            el("div", { className: "achievement-card__body" }, [
              el("time", { className: "achievement-card__year", text: item.year }),
              el("h3", { className: "achievement-card__title", text: item.title }),
              el("p", { className: "achievement-card__desc mb-0", text: item.description }),
            ]),
          ]),
        ])
      )),
    ])
  );

  // ── Contact (Bootstrap form) ──
  const contactChildren = [
    sectionHeader(data.contact.title, data.contact.subtitle),
    el("div", { className: "contact__socials reveal d-flex flex-wrap justify-content-center gap-3" }, data.contact.socials.map((s) =>
      el("a", { className: "social-link", href: s.url, target: "_blank", rel: "noopener", title: s.name }, [
        el("span", { className: "social-link__icon", text: s.icon }),
        el("span", { className: "social-link__name", text: s.name }),
      ])
    )),
  ];

  if (data.contact.form.enabled) {
    contactChildren.push(
      el("form", { className: "contact__form reveal needs-validation", id: "contact-form", novalidate: true }, [
        el("div", { className: "mb-3" }, [
          el("label", { className: "form-label", for: "name" }, [ui.formName]),
          el("input", { className: "form-control", id: "name", name: "name", type: "text", required: true, placeholder: ui.formNamePlaceholder }),
          el("div", { className: "invalid-feedback", text: "Please enter your name." }),
        ]),
        el("div", { className: "mb-3" }, [
          el("label", { className: "form-label", for: "email" }, [ui.formEmail]),
          el("input", { className: "form-control", id: "email", name: "email", type: "email", required: true, placeholder: meta.email }),
          el("div", { className: "invalid-feedback", text: "Please enter a valid email." }),
        ]),
        el("div", { className: "mb-3" }, [
          el("label", { className: "form-label", for: "message" }, [ui.formMessage]),
          el("textarea", { className: "form-control", id: "message", name: "message", rows: "5", required: true, placeholder: ui.formMessagePlaceholder }),
          el("div", { className: "invalid-feedback", text: "Please enter a message." }),
        ]),
        el("button", { className: "p-btn p-btn--primary w-100", type: "submit", text: data.contact.form.submitLabel }),
        el("p", { className: "form-success mt-3", id: "form-success", hidden: true, text: data.contact.form.successMessage }),
      ])
    );
  }

  document.querySelector('[data-section="contact"]').appendChild(
    el("div", { className: "container contact__inner" }, contactChildren)
  );

  document.querySelector("[data-footer-copy]").textContent = `© ${meta.year} ${meta.name}.`;
  document.title = `${meta.name} — ${meta.title}`;

  // ── Init libs ──
  initProjectSwiper();
  bootstrap.ScrollSpy.getOrCreateInstance(document.body);

  navMenu.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", closeMobileNav);
  });

  // ── Theme (both toggles) ──
  const themeLabel = document.querySelector("[data-theme-label]");
  const stored = localStorage.getItem("theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

  function applyTheme(dark) {
    document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
    document.body.setAttribute("data-bs-theme", dark ? "dark" : "light");
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", dark ? "#000000" : "#fbfbfd");
    if (themeLabel) themeLabel.textContent = dark ? ui.themeLight : ui.themeDark;
    localStorage.setItem("theme", dark ? "dark" : "light");
  }

  applyTheme(stored ? stored === "dark" : prefersDark);

  function toggleTheme() {
    applyTheme(document.documentElement.getAttribute("data-theme") !== "dark");
  }

  document.getElementById("theme-toggle")?.addEventListener("click", toggleTheme);
  document.getElementById("theme-toggle-desktop")?.addEventListener("click", toggleTheme);

  // ── Scroll ──
  const header = document.getElementById("site-header");
  const progressBar = document.getElementById("scroll-progress");
  const backToTopBtn = document.getElementById("back-to-top");

  function onScroll() {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    header.classList.toggle("site-header--scrolled", y > 10);
    if (progressBar) progressBar.style.width = `${max > 0 ? (y / max) * 100 : 0}%`;
    if (backToTopBtn) {
      const show = y > 500;
      backToTopBtn.hidden = !show;
      backToTopBtn.classList.toggle("back-to-top--visible", show);
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  backToTopBtn?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  // ── Hero parallax ──
  const avatarWrap = document.getElementById("hero-avatar-wrap");
  if (avatarWrap && window.matchMedia("(pointer: fine)").matches) {
    heroSection.addEventListener("mousemove", (e) => {
      const rect = heroSection.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      avatarWrap.style.transform = `rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
    });
    heroSection.addEventListener("mouseleave", () => { avatarWrap.style.transform = ""; });
  }

  // ── Contact form (Bootstrap validation) ──
  const form = document.getElementById("contact-form");
  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!form.checkValidity()) {
      form.classList.add("was-validated");
      return;
    }
    const success = document.getElementById("form-success");
    success.hidden = false;
    form.reset();
    form.classList.remove("was-validated");
    setTimeout(() => { success.hidden = true; }, 5000);
  });

  observeReveals();
})();
