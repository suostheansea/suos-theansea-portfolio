(function () {
  "use strict";

  const SECTION_META = {
    profile: { icon: "fas fa-user", span: "cv-span-6", kmTitle: "ប្រវត្តិសង្ខេប" },
    objective: { icon: "fas fa-bullseye", span: "cv-span-6", kmTitle: "គោលបំណងអាជីព" },
    experience: { icon: "fas fa-briefcase", span: "cv-span-12", kmTitle: "បទពិសោធន៍ការងារ" },
    education: { icon: "fas fa-graduation-cap", span: "cv-span-6", kmTitle: "ការសិក្សា" },
    certifications: { icon: "fas fa-award", span: "cv-span-6", kmTitle: "វិញ្ញាបនបត្រ" },
    "tech-skills": { icon: "fas fa-microchip", span: "cv-span-12", kmTitle: "ជំនាញបច្ចេកទេស" },
    "soft-skills": { icon: "fas fa-users", span: "cv-span-6", kmTitle: "ជំនាញទន់" },
    interests: { icon: "fas fa-heart", span: "cv-span-6", kmTitle: "ចំណាប់អារម្មណ៍" },
    languages: { icon: "fas fa-language", span: "cv-span-12", kmTitle: "ភាសា" }
  };

  const UI_I18N = {
    en: {
      nav_home: "Home",
      nav_profile: "Profile",
      nav_experience: "Experience",
      nav_education: "Education",
      nav_certificates: "Certificates",
      nav_skills: "Skills",
      nav_contact: "Contact",
      connect: "CONNECT",
      contact_eyebrow: "Contact",
      contact_title: "Get In Touch",
      contact_subtitle: "Feel free to reach out directly via phone, email, or Telegram.",
      theme_light: "ថ្ងៃ",
      theme_dark: "យប់",
      lang_btn: "A",
      install_short: "App",
      install_title: "Add to Home Screen",
      install_sub: "Install this portfolio on your phone for one-tap app access"
    },
    km: {
      nav_home: "ទំព័រដើម",
      nav_profile: "ប្រវត្តិសង្ខេប",
      nav_experience: "បទពិសោធន៍",
      nav_education: "ការសិក្សា",
      nav_certificates: "វិញ្ញាបនបត្រ",
      nav_skills: "ជំនាញ",
      nav_contact: "ទំនាក់ទំនង",
      connect: "ទំនាក់ទំនង",
      contact_eyebrow: "ទំនាក់ទំនង",
      contact_title: "ទំនាក់ទំនងមកខ្ញុំ",
      contact_subtitle: "អ្នកអាចទាក់ទងមកខ្ញុំដោយផ្ទាល់តាមទូរសព្ទ អ៊ីមែល ឬ Telegram។",
      theme_light: "ថ្ងៃ",
      theme_dark: "យប់",
      lang_btn: "ខ្មែរ",
      install_short: "ដាក់ App",
      install_title: "ដាក់លើ Home Screen",
      install_sub: "ដាក់ Portfolio នេះលើអេក្រង់ទូរសព្ទដើម្បីបើកដូច App"
    }
  };

  const LOTUS_MANDALA_SVG = `
    <svg class="hero-lotus-halo" viewBox="0 0 360 360" fill="none" aria-hidden="true">
      <g stroke="currentColor" stroke-width="1.35" stroke-linejoin="round">
        <path d="M180 28 C206 72, 232 106, 232 152 C232 192, 208 218, 180 218 C152 218, 128 192, 128 152 C128 106, 154 72, 180 28 Z" fill="rgba(96,165,250,0.08)"/>
        <path d="M180 56 C198 92, 214 118, 214 152 C214 180, 198 198, 180 198 C162 198, 146 180, 146 152 C146 118, 162 92, 180 56 Z"/>
        <path d="M134 140 C92 108, 52 114, 24 148 C58 168, 94 190, 134 196" fill="rgba(96,165,250,0.06)"/>
        <path d="M226 140 C268 108, 308 114, 336 148 C302 168, 266 190, 226 196" fill="rgba(96,165,250,0.06)"/>
        <path d="M138 198 C94 196, 56 220, 38 258 C78 258, 118 248, 152 224" fill="rgba(96,165,250,0.05)"/>
        <path d="M222 198 C266 196, 304 220, 322 258 C282 258, 242 248, 208 224" fill="rgba(96,165,250,0.05)"/>
        <path d="M148 96 C126 70, 96 66, 74 82 C92 102, 114 118, 136 126"/>
        <path d="M212 96 C234 70, 264 66, 286 82 C268 102, 246 118, 224 126"/>
        <circle cx="180" cy="158" r="76" stroke-dasharray="4 5" opacity="0.55"/>
        <circle cx="180" cy="158" r="118" stroke-dasharray="2 7" opacity="0.35"/>
      </g>
    </svg>
  `;

  /**
   * Create a DOM element with optional class name and text content.
   */
  function createEl(tag, className, textContent) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (textContent !== undefined && textContent !== null) {
      el.textContent = textContent;
    }
    return el;
  }

  /**
   * Create an anchor element with a Font Awesome icon and label.
   */
  function createIconLink(item, className) {
    const link = createEl("a", className);
    const href = item.href || "#";
    link.href = href;

    if (item.external && !href.startsWith("#")) {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }

    if (href.startsWith("#placeholder-")) {
      link.dataset.placeholder = "true";
      link.title = "Placeholder link (update in js/data.js)";
    }

    if (item.iconClass) {
      const icon = createEl("i", item.iconClass);
      icon.setAttribute("aria-hidden", "true");
      link.appendChild(icon);
    }

    link.appendChild(createEl("span", "", item.label || ""));
    return link;
  }

  /**
   * Render a bullet list from an array of strings.
   */
  function createBulletList(items) {
    const ul = createEl("ul", "cv-list");
    items.forEach((text) => {
      ul.appendChild(createEl("li", "", text));
    });
    return ul;
  }

  /**
   * Render styled list variants based on section id.
   */
  function createStyledList(sectionId, items) {
    if (sectionId === "tech-skills") {
      const ul = createEl("ul", "skills-grid");
      items.forEach((text) => {
        const li = createEl("li");
        const icon = createEl("i", "fas fa-circle-check");
        icon.setAttribute("aria-hidden", "true");
        li.appendChild(icon);
        li.appendChild(createEl("span", "", text));
        ul.appendChild(li);
      });
      return ul;
    }

    if (sectionId === "soft-skills") {
      const ul = createEl("ul", "tags-list");
      items.forEach((text) => {
        const li = createEl("li");
        const icon = createEl("i", "fas fa-check");
        icon.setAttribute("aria-hidden", "true");
        li.appendChild(icon);
        li.appendChild(createEl("span", "", text));
        ul.appendChild(li);
      });
      return ul;
    }

    if (sectionId === "interests") {
      const ul = createEl("ul", "interests-list");
      items.forEach((text) => {
        const li = createEl("li");
        const icon = createEl("i", "fas fa-star");
        icon.setAttribute("aria-hidden", "true");
        li.appendChild(icon);
        li.appendChild(createEl("span", "", text));
        ul.appendChild(li);
      });
      return ul;
    }

    return createBulletList(items);
  }

  /**
   * Build bio paragraph with optional highlighted organization phrase.
   */
  function buildBioParagraph(bioText, highlightPhrase) {
    const p = createEl("p", "home-bio");
    if (!bioText) return p;

    if (highlightPhrase && bioText.includes(highlightPhrase)) {
      const idx = bioText.indexOf(highlightPhrase);
      p.appendChild(document.createTextNode(bioText.slice(0, idx)));
      p.appendChild(createEl("span", "bio-highlight", highlightPhrase));
      p.appendChild(
        document.createTextNode(bioText.slice(idx + highlightPhrase.length))
      );
    } else {
      p.textContent = bioText;
    }
    return p;
  }

  /**
   * Render top navbar brand info.
   */
  function renderNavBrand(hero) {
    if (!hero) return;
    const mono = document.getElementById("nav-monogram");
    const nameEl = document.getElementById("nav-brand-name");
    const subEl = document.getElementById("nav-brand-sub");

    if (mono && hero.monogram) mono.textContent = hero.monogram;
    if (nameEl && hero.name) nameEl.textContent = hero.name;
    if (subEl && hero.brandSubtitle) subEl.textContent = hero.brandSubtitle;
  }

  /**
   * Render the 2-column Royal Emerald Khmer Hero section.
   */
  function renderHero(hero) {
    const container = document.getElementById("hero-container");
    if (!container || !hero) return;

    const grid = createEl("div", "hero-grid");
    const left = createEl("div", "hero-left");
    const right = createEl("div", "hero-right");

    // Top Meta Row: Role Pill + Khmer Name Ornament
    const topMeta = createEl("div", "hero-top-meta");
    if (hero.role) {
      const rolePill = createEl("span", "hero-role-pill");
      rolePill.appendChild(createEl("span", "hero-role-dot"));
      rolePill.appendChild(createEl("span", "", hero.role));
      topMeta.appendChild(rolePill);
    }
    if (hero.khmerName) {
      const kh = createEl("span", "hero-khmer-name");
      kh.appendChild(createEl("span", "", "❖"));
      kh.appendChild(createEl("span", "", hero.khmerName));
      topMeta.appendChild(kh);
    }
    left.appendChild(topMeta);

    // Name, Gold Tagline, Bio
    left.appendChild(createEl("h1", "", hero.name || ""));
    if (hero.tagline) {
      left.appendChild(createEl("p", "hero-tagline", hero.tagline));
    }
    left.appendChild(buildBioParagraph(hero.bio, hero.bioHighlight));

    // Highlight Badges Row
    if (Array.isArray(hero.highlights) && hero.highlights.length) {
      const hlWrap = createEl("div", "hero-highlights");
      hero.highlights.forEach((item) => {
        const chip = createEl("span", "highlight-chip");
        if (item.iconClass) {
          const ic = createEl("i", item.iconClass);
          ic.setAttribute("aria-hidden", "true");
          chip.appendChild(ic);
        }
        chip.appendChild(createEl("strong", "", item.label || ""));
        if (item.detail) {
          chip.appendChild(createEl("span", "highlight-sep", "·"));
          chip.appendChild(createEl("span", "", item.detail));
        }
        hlWrap.appendChild(chip);
      });
      left.appendChild(hlWrap);
    }

    // CTA Action Buttons
    if (Array.isArray(hero.primaryActions) && hero.primaryActions.length) {
      const btns = createEl("div", "btns");
      hero.primaryActions.forEach((action, index) => {
        const cls = index === 0 ? "btn-primary" : "btn-primary btn-secondary";
        btns.appendChild(createIconLink(action, cls));
      });
      left.appendChild(btns);
    }

    // Right Column: Radiant Lotus Halo + Portrait Cutout
    right.innerHTML = LOTUS_MANDALA_SVG;
    const portraitWrap = createEl("div", "hero-portrait-wrap");
    const portraitSrc = hero.profileCutout || hero.profileImage;

    if (portraitSrc) {
      const img = createEl(
        "img",
        hero.profileCutout ? "hero-portrait-img" : "hero-portrait-fallback"
      );
      img.src = portraitSrc;
      img.alt = hero.name || "Profile Portrait";
      img.addEventListener("error", () => {
        if (hero.profileImage && img.src.indexOf(hero.profileImage) === -1) {
          img.className = "hero-portrait-fallback";
          img.src = hero.profileImage;
        }
      });
      portraitWrap.appendChild(img);
    }
    right.appendChild(portraitWrap);

    grid.appendChild(left);
    grid.appendChild(right);
    container.appendChild(grid);

    // Bottom Connect Strip
    if (Array.isArray(hero.socialLinks) && hero.socialLinks.length) {
      const connectBar = createEl("div", "hero-connect-bar");
      const connectLabel = createEl("span", "connect-label", "CONNECT");
      connectLabel.dataset.i18n = "connect";
      connectBar.appendChild(connectLabel);

      const social = createEl("div", "social");
      hero.socialLinks.forEach((item) => {
        const cls = item.featured ? "social-link featured" : "social-link";
        social.appendChild(createIconLink(item, cls));
      });
      connectBar.appendChild(social);
      container.appendChild(connectBar);
    }
  }

  /**
   * Build the inner content for each CV card by section type.
   */
  function populateSectionCard(card, section) {
    switch (section.type) {
      case "paragraph": {
        card.appendChild(createEl("p", "cv-text", section.text || ""));
        break;
      }

      case "details": {
        const list = createEl("div", "detail-list");
        (section.items || []).forEach((item) => {
          const block = createEl("div", section.detailClass || "work-details");
          block.appendChild(createEl("div", "detail-title", item.heading || ""));
          if (item.meta) {
            const meta = createEl("div", "detail-meta");
            const cal = createEl("i", "far fa-calendar");
            cal.setAttribute("aria-hidden", "true");
            meta.appendChild(cal);
            meta.appendChild(createEl("span", "", item.meta));
            block.appendChild(meta);
          }
          if (Array.isArray(item.bullets) && item.bullets.length) {
            block.appendChild(createBulletList(item.bullets));
          }
          list.appendChild(block);
        });
        card.appendChild(list);
        break;
      }

      case "certifications": {
        const list = createEl("div", "cert-list");
        (section.items || []).forEach((cert) => {
          const block = createEl("div", "cert-item");
          block.appendChild(createEl("div", "detail-title", cert.name || ""));
          if (cert.issuer) {
            const meta = createEl("div", "detail-meta");
            const badgeIcon = createEl("i", "fas fa-building");
            badgeIcon.setAttribute("aria-hidden", "true");
            meta.appendChild(badgeIcon);
            meta.appendChild(createEl("span", "", cert.issuer));
            block.appendChild(meta);
          }
          if (cert.description) {
            block.appendChild(createEl("p", "cv-text", cert.description));
          }
          if (cert.linkUrl) {
            const certBtn = createIconLink(
              {
                label: cert.linkLabel || "View Certificate",
                iconClass: "fas fa-external-link-alt",
                href: cert.linkUrl,
                external: true
              },
              "cert-btn"
            );
            block.appendChild(certBtn);
          }
          list.appendChild(block);
        });
        card.appendChild(list);
        break;
      }

      case "list": {
        card.appendChild(createStyledList(section.id, section.items || []));
        break;
      }

      case "languages": {
        const list = createEl("div", "languages-list");
        (section.items || []).forEach((lang) => {
          const row = createEl("div", "language-item");
          const percent = Math.max(0, Math.min(100, Number(lang.percent) || 0));
          const label = `${lang.name || ""} — ${lang.levelText || ""}`;

          const header = createEl("div", "language-header");
          header.appendChild(createEl("span", "language-label", label));
          header.appendChild(createEl("span", "language-percent", `${percent}%`));
          row.appendChild(header);

          const bar = createEl("div", "skill-bar");
          bar.setAttribute("role", "progressbar");
          bar.setAttribute("aria-valuenow", String(percent));
          bar.setAttribute("aria-valuemin", "0");
          bar.setAttribute("aria-valuemax", "100");
          bar.setAttribute("aria-label", label);

          const level = createEl("div", "skill-level");
          level.dataset.percent = String(percent);
          bar.appendChild(level);

          row.appendChild(bar);
          list.appendChild(row);
        });
        card.appendChild(list);
        break;
      }

      default:
        break;
    }
  }

  /**
   * Render all CV section cards into #cv-grid.
   */
  function renderCvSections(sections) {
    const cvGrid = document.getElementById("cv-grid") || document.getElementById("cv");
    if (!cvGrid || !Array.isArray(sections)) return;

    sections.forEach((section) => {
      const meta = SECTION_META[section.id] || {
        icon: "fas fa-layer-group",
        span: "cv-span-12",
        kmTitle: section.title || ""
      };

      const card = createEl("section", `cv-part ${meta.span} hidden`);
      if (section.id) card.id = section.id;

      const header = createEl("div", "cv-card-header");
      const iconWrap = createEl("div", "cv-card-icon");
      const iconEl = createEl("i", meta.icon);
      iconEl.setAttribute("aria-hidden", "true");
      iconWrap.appendChild(iconEl);

      const titleWrap = createEl("div", "cv-card-title-wrap");
      const h2 = createEl("h2", "", section.title || "");
      h2.dataset.enTitle = section.title || "";
      h2.dataset.kmTitle = meta.kmTitle || section.title || "";
      titleWrap.appendChild(h2);
      titleWrap.appendChild(createEl("span", "cv-title-accent"));

      header.appendChild(iconWrap);
      header.appendChild(titleWrap);
      card.appendChild(header);

      populateSectionCard(card, section);
      cvGrid.appendChild(card);
    });
  }

  /**
   * Render the Contact section.
   */
  function renderContact(contact) {
    const container = document.getElementById("contact-container");
    if (!container || !contact) return;

    const eyebrow = createEl("span", "contact-eyebrow", "Contact");
    eyebrow.dataset.i18n = "contact_eyebrow";
    container.appendChild(eyebrow);

    const heading = createEl("h2", "", contact.title || "Get In Touch");
    heading.dataset.i18n = "contact_title";
    container.appendChild(heading);

    const sub = createEl(
      "p",
      "contact-subtitle",
      "Feel free to reach out directly via phone, email, or Telegram."
    );
    sub.dataset.i18n = "contact_subtitle";
    container.appendChild(sub);

    if (Array.isArray(contact.links) && contact.links.length) {
      const linksWrap = createEl("div", "contact-links");
      contact.links.forEach((item) => {
        linksWrap.appendChild(createIconLink(item, "contact-pill"));
      });
      container.appendChild(linksWrap);
    }

    if (contact.location) {
      const loc = createEl("p", "contact-location");
      const pin = createEl("i", "fas fa-location-dot");
      pin.setAttribute("aria-hidden", "true");
      loc.appendChild(pin);
      loc.appendChild(createEl("span", "", contact.location));
      container.appendChild(loc);
    }
  }

  /**
   * Render the Footer bar.
   */
  function renderFooter(footer) {
    const container = document.getElementById("footer-container");
    if (!container || !footer) return;
    container.textContent = footer.text || "";
  }

  /**
   * Reveal a CV card and animate any progress bars inside it.
   */
  function revealCard(card) {
    card.classList.remove("hidden");
    card.classList.add("show");

    const bars = card.querySelectorAll(".skill-level");
    bars.forEach((bar) => {
      const targetWidth = bar.dataset.percent || "0";
      bar.style.width = `${targetWidth}%`;
    });
  }

  /**
   * Observe CV cards and reveal them as they enter the viewport.
   */
  function initScrollReveal() {
    const cards = document.querySelectorAll(".cv-part");
    if (!cards.length) return;

    if (!("IntersectionObserver" in window)) {
      cards.forEach(revealCard);
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            revealCard(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );

    cards.forEach((card) => observer.observe(card));
  }

  /**
   * Light/Dark theme toggle and EN/KM UI language toggle with localStorage persistence.
   */
  function initThemeAndLanguage() {
    const html = document.documentElement;
    const themeBtn = document.getElementById("theme-toggle");
    const themeIcon = document.getElementById("theme-toggle-icon");
    const themeLabel = document.getElementById("theme-toggle-label");
    const langBtn = document.getElementById("lang-toggle");
    const langLabel = document.getElementById("lang-toggle-label");

    let currentTheme = "light";
    let currentLang = "en";

    try {
      const savedTheme = localStorage.getItem("portfolio_theme");
      const savedLang = localStorage.getItem("portfolio_lang");
      if (savedTheme === "dark" || savedTheme === "light") currentTheme = savedTheme;
      if (savedLang === "km" || savedLang === "en") currentLang = savedLang;
    } catch (_) {}

    const applyTheme = (theme) => {
      currentTheme = theme;
      html.setAttribute("data-theme", theme);
      const dict = UI_I18N[currentLang] || UI_I18N.en;
      if (themeIcon) {
        themeIcon.className = theme === "dark" ? "fas fa-moon" : "fas fa-sun";
      }
      if (themeLabel) {
        themeLabel.textContent = theme === "dark" ? dict.theme_dark : dict.theme_light;
      }
      try {
        localStorage.setItem("portfolio_theme", theme);
      } catch (_) {}
    };

    const applyLang = (lang) => {
      currentLang = lang;
      html.lang = lang === "km" ? "km" : "en";
      const dict = UI_I18N[lang] || UI_I18N.en;

      document.querySelectorAll("[data-i18n]").forEach((el) => {
        const key = el.dataset.i18n;
        if (dict[key]) el.textContent = dict[key];
      });

      document.querySelectorAll(".cv-part h2[data-en-title]").forEach((h2) => {
        h2.textContent = lang === "km" ? h2.dataset.kmTitle : h2.dataset.enTitle;
      });

      if (langLabel) langLabel.textContent = dict.lang_btn;
      if (themeLabel) {
        themeLabel.textContent = currentTheme === "dark" ? dict.theme_dark : dict.theme_light;
      }
      try {
        localStorage.setItem("portfolio_lang", lang);
      } catch (_) {}
    };

    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        applyTheme(currentTheme === "dark" ? "light" : "dark");
      });
    }

    if (langBtn) {
      langBtn.addEventListener("click", () => {
        applyLang(currentLang === "en" ? "km" : "en");
      });
    }

    applyTheme(currentTheme);
    applyLang(currentLang);
  }

  /**
   * Mobile navigation toggle, scroll progress bar, active nav link, and back-to-top button.
   */
  function initNavigationAndScrollUI() {
    const nav = document.getElementById("site-nav");
    const navToggle = document.getElementById("nav-toggle");
    const navMenu = document.getElementById("nav-menu");
    const progressBar = document.getElementById("scroll-progress");
    const backToTop = document.getElementById("back-to-top");
    const navLinks = Array.from(document.querySelectorAll(".nav-link"));

    const closeMenu = () => {
      if (!navMenu || !navToggle) return;
      navMenu.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
      const icon = navToggle.querySelector("i");
      if (icon) icon.className = "fas fa-bars";
    };

    if (navToggle && navMenu) {
      navToggle.addEventListener("click", () => {
        const isOpen = navMenu.classList.toggle("open");
        navToggle.setAttribute("aria-expanded", String(isOpen));
        const icon = navToggle.querySelector("i");
        if (icon) icon.className = isOpen ? "fas fa-xmark" : "fas fa-bars";
      });

      document.addEventListener("click", (event) => {
        if (
          navMenu.classList.contains("open") &&
          !navMenu.contains(event.target) &&
          !navToggle.contains(event.target)
        ) {
          closeMenu();
        }
      });

      navLinks.forEach((link) => {
        link.addEventListener("click", closeMenu);
      });
    }

    if (backToTop) {
      backToTop.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    const trackedSections = navLinks
      .map((link) => {
        const id = (link.getAttribute("href") || "").replace("#", "");
        const el = id ? document.getElementById(id) : null;
        return el ? { link, el } : null;
      })
      .filter(Boolean);

    const onScroll = () => {
      const scrollY = window.scrollY || window.pageYOffset;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      if (progressBar && docHeight > 0) {
        const pct = Math.min(100, Math.max(0, (scrollY / docHeight) * 100));
        progressBar.style.width = `${pct}%`;
      }

      if (nav) {
        nav.classList.toggle("scrolled", scrollY > 12);
      }

      if (backToTop) {
        backToTop.classList.toggle("visible", scrollY > 560);
      }

      if (trackedSections.length) {
        const atBottom =
          docHeight > 0 && scrollY >= docHeight - 28;
        let current = trackedSections[0];

        if (atBottom) {
          current = trackedSections[trackedSections.length - 1];
        } else {
          const offset = scrollY + 150;
          for (const item of trackedSections) {
            const top = item.el.getBoundingClientRect().top + scrollY;
            if (top <= offset) {
              current = item;
            }
          }
        }
        navLinks.forEach((l) => l.classList.remove("active"));
        if (current) current.link.classList.add("active");
      }
    };

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.forEach((l) => l.classList.remove("active"));
        link.classList.add("active");
      });
    });

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /**
   * Smoothly scroll internal anchor links and prevent placeholder links from jumping.
   */
  function initLinkBehavior() {
    document.addEventListener("click", (event) => {
      const anchor = event.target.closest("a");
      if (!anchor) return;

      const href = anchor.getAttribute("href") || "";
      if (anchor.dataset.placeholder === "true" || href === "#") {
        event.preventDefault();
        return;
      }

      if (href.startsWith("#") && href.length > 1) {
        const target = document.querySelector(href);
        if (target) {
          event.preventDefault();
          target.scrollIntoView({ behavior: "smooth", block: "start" });
          if (history.replaceState) {
            history.replaceState(null, "", href);
          }
        }
      }
    });
  }

  /**
   * Register Service Worker and wire Add-to-Home-Screen install button & guide modal.
   */
  function initPwaInstall() {
    if ("serviceWorker" in navigator && location.protocol !== "file:") {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    }

    const installBtn = document.getElementById("install-btn");
    const modal = document.getElementById("install-modal");
    const closeBtn = document.getElementById("install-modal-close");
    if (!installBtn) return;

    const isStandalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      window.navigator.standalone === true;

    if (isStandalone) {
      installBtn.hidden = true;
      return;
    }

    let deferredPrompt = null;

    window.addEventListener("beforeinstallprompt", (event) => {
      event.preventDefault();
      deferredPrompt = event;
      installBtn.hidden = false;
    });

    window.addEventListener("appinstalled", () => {
      deferredPrompt = null;
      installBtn.hidden = true;
      if (modal) modal.hidden = true;
    });

    const closeModal = () => {
      if (modal) modal.hidden = true;
    };

    installBtn.addEventListener("click", async () => {
      if (deferredPrompt) {
        deferredPrompt.prompt();
        try {
          await deferredPrompt.userChoice;
        } catch (_) {}
        deferredPrompt = null;
      } else if (modal) {
        modal.hidden = false;
      }
    });

    if (closeBtn) {
      closeBtn.addEventListener("click", closeModal);
    }

    if (modal) {
      modal.addEventListener("click", (event) => {
        if (event.target === modal) closeModal();
      });
    }

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && modal && !modal.hidden) {
        closeModal();
      }
    });
  }

  /**
   * Bootstrap application once DOM is ready.
   */
  function init() {
    const data = window.PORTFOLIO_DATA;
    if (!data) return;

    if (data.meta && data.meta.pageTitle) {
      document.title = data.meta.pageTitle;
    }

    renderNavBrand(data.hero);
    renderHero(data.hero);
    renderCvSections(data.cvSections);
    renderContact(data.contact);
    renderFooter(data.footer);

    initThemeAndLanguage();
    initScrollReveal();
    initNavigationAndScrollUI();
    initLinkBehavior();
    initPwaInstall();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
