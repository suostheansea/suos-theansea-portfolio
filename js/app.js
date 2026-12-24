(function () {
  "use strict";

  const SECTION_META = {
    profile: { icon: "fas fa-user-tie", span: "cv-span-6" },
    objective: { icon: "fas fa-bullseye", span: "cv-span-6" },
    experience: { icon: "fas fa-briefcase", span: "cv-span-12" },
    education: { icon: "fas fa-graduation-cap", span: "cv-span-6" },
    certifications: { icon: "fas fa-award", span: "cv-span-6" },
    "tech-skills": { icon: "fas fa-microchip", span: "cv-span-12" },
    "soft-skills": { icon: "fas fa-users", span: "cv-span-6" },
    interests: { icon: "fas fa-sparkles", span: "cv-span-6" },
    languages: { icon: "fas fa-language", span: "cv-span-12" }
  };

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

    const labelSpan = createEl("span", "", item.label || "");
    link.appendChild(labelSpan);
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
   * Update navbar brand text from hero name.
   */
  function renderNavBrand(hero) {
    const brandText = document.querySelector("#nav-brand .nav-brand-text");
    if (brandText && hero && hero.name) {
      brandText.textContent = hero.name;
    }
  }

  /**
   * Render the Hero section from PORTFOLIO_DATA.hero.
   */
  function renderHero(hero) {
    const homeSection = document.getElementById("home");
    const container = document.getElementById("hero-container");
    if (!homeSection || !container || !hero) return;

    if (hero.backgroundImage) {
      homeSection.style.backgroundImage = `url("${hero.backgroundImage}")`;
    }

    const avatarWrap = createEl("div", "profile-avatar-wrap");
    const avatarInner = createEl("div", "profile-avatar-inner");

    const showPlaceholder = () => {
      avatarInner.innerHTML = "";
      const placeholder = createEl("div", "profile-placeholder");
      const icon = createEl("i", "fas fa-user");
      icon.setAttribute("aria-hidden", "true");
      placeholder.appendChild(icon);
      avatarInner.appendChild(placeholder);
    };

    if (hero.profileImage) {
      const img = createEl("img", "profile-img");
      img.src = hero.profileImage;
      img.alt = hero.name || "Profile Photo";
      img.addEventListener("error", showPlaceholder);
      avatarInner.appendChild(img);
    } else {
      showPlaceholder();
    }

    avatarWrap.appendChild(avatarInner);
    container.appendChild(avatarWrap);
    container.appendChild(createEl("h1", "", hero.name || ""));

    if (hero.role) {
      const roleBadge = createEl("div", "hero-role-badge");
      const roleIcon = createEl("i", "fas fa-laptop-code");
      roleIcon.setAttribute("aria-hidden", "true");
      roleBadge.appendChild(roleIcon);
      roleBadge.appendChild(createEl("span", "", hero.role));
      container.appendChild(roleBadge);
    }

    container.appendChild(createEl("p", "home-bio", hero.bio || ""));

    if (Array.isArray(hero.primaryActions) && hero.primaryActions.length) {
      const btns = createEl("div", "btns");
      hero.primaryActions.forEach((action, index) => {
        const cls = index === 0 ? "btn-primary" : "btn-primary btn-secondary";
        btns.appendChild(createIconLink(action, cls));
      });
      container.appendChild(btns);
    }

    if (Array.isArray(hero.socialLinks) && hero.socialLinks.length) {
      container.appendChild(createEl("div", "social-divider"));
      const social = createEl("div", "social");
      hero.socialLinks.forEach((item) => {
        social.appendChild(createIconLink(item, "social-link"));
      });
      container.appendChild(social);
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
        span: "cv-span-12"
      };
      const iconClass =
        section.id === "interests" ? "fas fa-heart" : meta.icon;

      const card = createEl("section", `cv-part ${meta.span} hidden`);
      if (section.id) card.id = section.id;

      const header = createEl("div", "cv-card-header");
      const iconWrap = createEl("div", "cv-card-icon");
      const iconEl = createEl("i", iconClass);
      iconEl.setAttribute("aria-hidden", "true");
      iconWrap.appendChild(iconEl);

      header.appendChild(iconWrap);
      header.appendChild(createEl("h2", "", section.title || ""));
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

    container.appendChild(createEl("span", "contact-eyebrow", "Contact"));
    container.appendChild(createEl("h2", "", contact.title || "Get In Touch"));
    container.appendChild(
      createEl(
        "p",
        "contact-subtitle",
        "Feel free to reach out directly via phone, email, or Telegram."
      )
    );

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
      { threshold: 0.1 }
    );

    cards.forEach((card) => observer.observe(card));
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
        nav.classList.toggle("scrolled", scrollY > 40);
      }

      if (backToTop) {
        backToTop.classList.toggle("visible", scrollY > 360);
      }

      if (trackedSections.length) {
        const offset = scrollY + 140;
        let current = trackedSections[0];
        for (const item of trackedSections) {
          if (item.el.offsetTop <= offset) {
            current = item;
          }
        }
        navLinks.forEach((l) => l.classList.remove("active"));
        if (current) current.link.classList.add("active");
      }
    };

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

    initScrollReveal();
    initNavigationAndScrollUI();
    initLinkBehavior();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
