(function () {
  "use strict";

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

    link.appendChild(document.createTextNode(item.label || ""));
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
    const showPlaceholder = () => {
      avatarWrap.innerHTML = "";
      const placeholder = createEl("div", "profile-placeholder");
      const icon = createEl("i", "fas fa-user");
      icon.setAttribute("aria-hidden", "true");
      placeholder.appendChild(icon);
      avatarWrap.appendChild(placeholder);
    };

    if (hero.profileImage) {
      const img = createEl("img", "profile-img");
      img.src = hero.profileImage;
      img.alt = hero.name || "Profile Photo";
      img.addEventListener("error", showPlaceholder);
      avatarWrap.appendChild(img);
    } else {
      showPlaceholder();
    }

    container.appendChild(avatarWrap);
    container.appendChild(createEl("h1", "", hero.name || ""));
    container.appendChild(createEl("h3", "", hero.role || ""));
    container.appendChild(createEl("p", "home-bio", hero.bio || ""));

    if (Array.isArray(hero.primaryActions) && hero.primaryActions.length) {
      const btns = createEl("div", "btns");
      hero.primaryActions.forEach((action) => {
        btns.appendChild(createIconLink(action, "btn-primary"));
      });
      container.appendChild(btns);
    }

    if (Array.isArray(hero.socialLinks) && hero.socialLinks.length) {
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
            block.appendChild(createEl("div", "detail-meta", item.meta));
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
            block.appendChild(createEl("div", "detail-meta", cert.issuer));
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
        card.appendChild(createBulletList(section.items || []));
        break;
      }

      case "languages": {
        const list = createEl("div", "languages-list");
        (section.items || []).forEach((lang) => {
          const row = createEl("div", "language-item");
          const label = `${lang.name || ""} : ${lang.levelText || ""}`;
          row.appendChild(createEl("span", "language-label", label));

          const bar = createEl("div", "skill-bar");
          const percent = Math.max(0, Math.min(100, Number(lang.percent) || 0));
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
   * Render all CV section cards into #cv.
   */
  function renderCvSections(sections) {
    const cvContainer = document.getElementById("cv");
    if (!cvContainer || !Array.isArray(sections)) return;

    sections.forEach((section) => {
      const card = createEl("section", "cv-part hidden");
      if (section.id) card.id = section.id;

      card.appendChild(createEl("h2", "", section.title || ""));
      populateSectionCard(card, section);
      cvContainer.appendChild(card);
    });
  }

  /**
   * Render the Contact section.
   */
  function renderContact(contact) {
    const container = document.getElementById("contact-container");
    if (!container || !contact) return;

    container.appendChild(createEl("h2", "", contact.title || "Get In Touch"));

    if (Array.isArray(contact.links) && contact.links.length) {
      const linksWrap = createEl("div", "contact-links");
      contact.links.forEach((item) => {
        linksWrap.appendChild(createIconLink(item, "contact-pill"));
      });
      container.appendChild(linksWrap);
    }

    if (contact.location) {
      container.appendChild(createEl("p", "contact-location", contact.location));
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
      { threshold: 0.12 }
    );

    cards.forEach((card) => observer.observe(card));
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

    renderHero(data.hero);
    renderCvSections(data.cvSections);
    renderContact(data.contact);
    renderFooter(data.footer);

    initScrollReveal();
    initLinkBehavior();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
