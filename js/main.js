/* ==========================================================================
   SAVORA – SOUTH INDIAN KITCHEN
   Shared JavaScript: Navigation, Animations, Filters, Carousel, Forms & Modals
   Author: Pavishini Karthikeyan
   ========================================================================== */

document.documentElement.classList.add("js-ready");

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* --------------------------------------------------------------------------
   1. Global Sticky Navigation & Mobile Drawer
   -------------------------------------------------------------------------- */
const header = document.querySelector("[data-header]");
const navToggle = document.querySelector("[data-nav-toggle]");
const mobileDrawer = document.querySelector("[data-mobile-drawer]");

const closeMobileNav = () => {
  if (!navToggle || !mobileDrawer) return;
  navToggle.setAttribute("aria-expanded", "false");
  navToggle.setAttribute("aria-label", "Open navigation");
  mobileDrawer.classList.remove("is-open");
};

if (navToggle && mobileDrawer) {
  navToggle.addEventListener("click", () => {
    const isOpen = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    mobileDrawer.classList.toggle("is-open", !isOpen);
  });

  mobileDrawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMobileNav);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && mobileDrawer.classList.contains("is-open")) {
      closeMobileNav();
      navToggle.focus();
    }
  });
}

/* --------------------------------------------------------------------------
   2. Scroll Progress Bar, Sticky Header, Hero Parallax & Back-to-Top Ring
   -------------------------------------------------------------------------- */
const scrollProgress = document.querySelector("[data-scroll-progress]");
const heroMediaImg = document.querySelector(".hero__media img");
const backTop = document.querySelector("[data-back-top]");

if (backTop) {
  backTop.innerHTML = `
    <svg class="back-to-top__ring" viewBox="0 0 52 52" aria-hidden="true">
      <circle class="back-to-top__track" cx="26" cy="26" r="22"></circle>
      <circle class="back-to-top__progress" cx="26" cy="26" r="22" data-back-top-progress></circle>
    </svg>
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="currentColor" d="m12 6.5-7 7 1.4 1.4 4.6-4.6V20h2V10.3l4.6 4.6 1.4-1.4z"/>
    </svg>
  `;
  backTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
  });
}

const backTopCircle = document.querySelector("[data-back-top-progress]");
const ringCircumference = 2 * Math.PI * 22; // ~138.23

const updateScrollUI = () => {
  const scrollY = window.scrollY;
  const total = document.documentElement.scrollHeight - window.innerHeight;
  const ratio = total > 0 ? Math.min(Math.max(scrollY / total, 0), 1) : 0;

  if (header) header.classList.toggle("is-scrolled", scrollY > 24);
  if (scrollProgress) scrollProgress.style.width = `${ratio * 100}%`;

  if (backTop) {
    backTop.classList.toggle("is-visible", scrollY > 420);
    if (backTopCircle) {
      backTopCircle.style.strokeDashoffset = String(ringCircumference * (1 - ratio));
    }
  }

  if (heroMediaImg && !prefersReducedMotion && scrollY < 900) {
    heroMediaImg.style.transform = `scale(1.06) translate3d(0, ${scrollY * 0.14}px, 0)`;
  }
};

window.addEventListener("scroll", updateScrollUI, { passive: true });
updateScrollUI();

/* Smooth Scrolling for Same-Page Anchors */
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const href = link.getAttribute("href");
    if (!href || href === "#") return;
    const target = document.querySelector(href);
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "start" });
    }
  });
});

/* --------------------------------------------------------------------------
   3. Staggered Scroll-Reveal Observer
   -------------------------------------------------------------------------- */
const staggerGroups = document.querySelectorAll(".cards-grid, .features-grid, .pillars-grid, .gallery-grid");
staggerGroups.forEach((group) => {
  [...group.children].forEach((child, idx) => {
    if (child.hasAttribute("data-reveal") && !child.style.getPropertyValue("--delay")) {
      child.style.setProperty("--delay", `${(idx % 6) * 0.07}s`);
    }
  });
});

const revealItems = document.querySelectorAll("[data-reveal]");
const kolamItems = document.querySelectorAll("[data-kolam]");
if ("IntersectionObserver" in window && !prefersReducedMotion) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add(entry.target.hasAttribute("data-kolam") ? "is-drawn" : "is-revealed");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -30px 0px" });

  revealItems.forEach((item) => revealObserver.observe(item));
  kolamItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-revealed"));
  kolamItems.forEach((item) => item.classList.add("is-drawn"));
}

/* --------------------------------------------------------------------------
   4. Shared Footer, Toast Notification & Image Fallback Behaviour
   -------------------------------------------------------------------------- */
const footer = document.querySelector("[data-footer]");
if (footer) {
  footer.innerHTML = `
    <div class="container">
      <div class="footer-grid">
        <div>
          <a class="brand" href="index.html" aria-label="SAVORA home">
            <span class="brand__mark"><img src="assets/images/favicon.svg" alt="" width="42" height="42"></span>
            <span class="brand__text">
              <span class="brand__name">SAVORA</span>
              <span class="brand__sub">South Indian Kitchen</span>
            </span>
          </a>
          <p style="margin-top:1rem;max-width:34ch">Tradition on a plate. Flavour in every bite.</p>
        </div>
        <div>
          <h3 class="footer-heading">Explore</h3>
          <ul class="footer-links">
            <li><a href="index.html">Home</a></li>
            <li><a href="menu.html">Menu</a></li>
            <li><a href="about.html">About</a></li>
          </ul>
        </div>
        <div>
          <h3 class="footer-heading">Visit</h3>
          <ul class="footer-links">
            <li><a href="reservation.html">Reservations</a></li>
            <li><a href="contact.html">Contact</a></li>
            <li><a href="contact.html#map-section">Address Placeholder</a></li>
          </ul>
        </div>
        <div>
          <h3 class="footer-heading">Portfolio Creator</h3>
          <p>Designed &amp; built by <strong style="color:var(--color-turmeric)">Pavishini Karthikeyan</strong> using HTML5, CSS3 &amp; Vanilla JavaScript.</p>
          <div class="social-row">
            <a class="social-pill" href="https://github.com/Pavishini?tab=repositories" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a class="social-pill" href="https://www.linkedin.com/in/pavishini-k" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <button class="developer-pill" type="button" data-project-credits>Project Credits</button>
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <p>&copy; ${new Date().getFullYear()} SAVORA – South Indian Kitchen. Portfolio Concept.</p>
        <div class="footer-credit-row">
          <span>Crafted by <span class="footer-credit-name">Pavishini Karthikeyan</span></span>
        </div>
      </div>
    </div>`;
}

/* Toast Notification Helper */
const toastEl = document.createElement("div");
toastEl.className = "toast";
toastEl.setAttribute("role", "status");
toastEl.setAttribute("aria-live", "polite");
document.body.appendChild(toastEl);

let toastTimer;
const showToast = (message) => {
  toastEl.textContent = message;
  toastEl.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove("is-visible");
  }, 3400);
};

/* Graceful Fallback SVG for Any Unavailable Image */
const FALLBACK_SVG =
  "data:image/svg+xml;charset=UTF-8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
      <rect width="800" height="600" fill="#313E17"/>
      <circle cx="400" cy="270" r="95" fill="#4C5C2D" stroke="#FFDE42" stroke-width="4"/>
      <path d="M345 310 C355 245, 415 215, 465 225 C455 285, 410 325, 345 310 Z" fill="#FFDE42" opacity="0.9"/>
      <text x="400" y="420" text-anchor="middle" fill="#FAF6EC" font-family="Georgia, serif" font-size="30" font-weight="bold">SAVORA</text>
      <text x="400" y="456" text-anchor="middle" fill="#FFDE42" font-family="sans-serif" font-size="16">South Indian Culinary Image</text>
    </svg>`
  );

document.querySelectorAll("img").forEach((img) => {
  img.addEventListener("error", () => {
    if (img.dataset.fallbackApplied) return;
    img.dataset.fallbackApplied = "true";
    img.src = FALLBACK_SVG;
  });
});

/* --------------------------------------------------------------------------
   5. Accessible Reusable Modal (Dish Details & About Lightbox)
   -------------------------------------------------------------------------- */
let modalBackdrop = null;
let lastFocusedElement = null;

const ensureModal = () => {
  if (modalBackdrop) return modalBackdrop;
  modalBackdrop = document.createElement("div");
  modalBackdrop.className = "modal-backdrop";
  modalBackdrop.setAttribute("role", "dialog");
  modalBackdrop.setAttribute("aria-modal", "true");
  modalBackdrop.setAttribute("aria-labelledby", "savora-modal-title");
  modalBackdrop.innerHTML = `
    <div class="modal-dialog" tabindex="-1">
      <button class="modal-close" type="button" aria-label="Close modal" data-modal-close>
        <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
          <path fill="currentColor" d="M18.3 5.71 12 12l6.3 6.29-1.41 1.42L10.59 13.4 4.29 19.71 2.88 18.29 9.17 12 2.88 5.71 4.29 4.29l6.3 6.3 6.29-6.3z"/>
        </svg>
      </button>
      <img class="modal-media" src="" alt="" data-modal-img>
      <div class="modal-body" data-modal-body></div>
    </div>
  `;
  document.body.appendChild(modalBackdrop);

  modalBackdrop.addEventListener("click", (event) => {
    if (event.target === modalBackdrop || event.target.closest("[data-modal-close]")) {
      closeModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modalBackdrop.classList.contains("is-open")) {
      closeModal();
    }
  });

  return modalBackdrop;
};

const openModal = ({ imgSrc = "", imgAlt = "", bodyHTML }) => {
  const modal = ensureModal();
  lastFocusedElement = document.activeElement;
  const img = modal.querySelector("[data-modal-img]");
  const body = modal.querySelector("[data-modal-body]");
  if (imgSrc) {
    img.hidden = false;
    img.src = imgSrc;
    img.alt = imgAlt;
  } else {
    img.hidden = true;
    img.removeAttribute("src");
    img.alt = "";
  }
  body.innerHTML = bodyHTML;
  modal.classList.add("is-open");
  document.body.style.overflow = "hidden";
  modal.querySelector("[data-modal-close]")?.focus();
};

document.querySelector("[data-project-credits]")?.addEventListener("click", () => {
  openModal({
    bodyHTML: `
      <span class="eyebrow">Portfolio Project Credits</span>
      <h2 id="savora-modal-title" style="margin-bottom:0.5rem">Designed &amp; Built by Pavishini Karthikeyan</h2>
      <p style="color:var(--color-text-muted)">SAVORA – South Indian Kitchen is a responsive, multi-page frontend portfolio website created without external frameworks to demonstrate clean UI/UX architecture, semantic HTML5, modern CSS3, and interactive Vanilla JavaScript.</p>
      <div class="modal-meta-grid">
        <div class="modal-meta-item">
          <strong>Tech Stack</strong>
          <span>HTML5, CSS3, Vanilla JS</span>
        </div>
        <div class="modal-meta-item">
          <strong>Key Features</strong>
          <span>Live Search &amp; Filters, Tasting List Sync, Modals, Validation</span>
        </div>
      </div>
      <div class="form-actions">
        <a class="btn btn--primary btn--sm" href="https://github.com/Pavishini?tab=repositories" target="_blank" rel="noopener noreferrer">GitHub Portfolio</a>
        <a class="btn btn--secondary btn--sm" href="https://www.linkedin.com/in/pavishini-k" target="_blank" rel="noopener noreferrer">LinkedIn Profile</a>
        <button class="btn btn--outline-dark btn--sm" type="button" data-modal-close>Close</button>
      </div>
    `
  });
});

const closeModal = () => {
  if (!modalBackdrop) return;
  modalBackdrop.classList.remove("is-open");
  document.body.style.overflow = "";
  if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
    lastFocusedElement.focus();
  }
};

/* --------------------------------------------------------------------------
   6. Menu Page: Category Filter + Search + Regional Tags + Tasting List + Modal
   -------------------------------------------------------------------------- */
const TASTING_STORAGE_KEY = "savora_tasting_list";

const getTastingList = () => {
  try {
    const raw = sessionStorage.getItem(TASTING_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const saveTastingList = (list) => {
  try {
    sessionStorage.setItem(TASTING_STORAGE_KEY, JSON.stringify(list));
  } catch {
    // Ignore storage restriction errors in private browsing
  }
};

const menuGrid = document.querySelector("[data-menu-grid]");
if (menuGrid) {
  const cards = [...menuGrid.querySelectorAll(".dish-card")];
  const search = document.querySelector("[data-menu-search]");
  const clearSearch = document.querySelector("[data-search-clear]");
  const filterButtons = [...document.querySelectorAll("[data-filter]")];
  const count = document.querySelector("[data-menu-count]");
  const emptyState = document.querySelector("[data-empty-state]");
  const tastingBar = document.querySelector("[data-tasting-bar]");
  const tastingCount = document.querySelector("[data-tasting-count]");
  const tastingNames = document.querySelector("[data-tasting-names]");
  let activeCategory = "all";

  const syncTastingUI = () => {
    const list = getTastingList();
    cards.forEach((card) => {
      const title = card.querySelector(".dish-card__title")?.textContent.trim() || "";
      const btn = card.querySelector("[data-tasting-toggle]");
      if (btn) {
        const added = list.includes(title);
        btn.setAttribute("aria-pressed", String(added));
        btn.textContent = added ? "✓ In Tasting List" : "+ Tasting List";
      }
    });
    if (tastingBar) {
      tastingBar.hidden = list.length === 0;
      if (tastingCount) tastingCount.textContent = String(list.length);
      if (tastingNames) tastingNames.textContent = list.join(", ");
    }
  };

  /* Enrich menu cards with Regional Origin / Spice chips and Tasting toggle */
  cards.forEach((card) => {
    const desc = card.querySelector(".dish-card__desc");
    const footer = card.querySelector(".dish-card__footer");
    const region = card.dataset.region;
    const spiceTag = card.dataset.spiceTag;
    const title = card.querySelector(".dish-card__title")?.textContent.trim() || "";

    if (desc && (region || spiceTag) && !card.querySelector(".dish-card__meta-tags")) {
      const tags = document.createElement("div");
      tags.className = "dish-card__meta-tags";
      if (region) tags.innerHTML += `<span class="meta-chip">${region}</span>`;
      if (spiceTag) tags.innerHTML += `<span class="meta-chip">${spiceTag}</span>`;
      desc.insertAdjacentElement("afterend", tags);
    }

    if (footer && title && !footer.querySelector("[data-tasting-toggle]")) {
      const priceHint = footer.querySelector("span");
      if (priceHint) priceHint.remove();
      const toggle = document.createElement("button");
      toggle.type = "button";
      toggle.className = "tasting-toggle";
      toggle.setAttribute("data-tasting-toggle", title);
      toggle.setAttribute("aria-pressed", "false");
      toggle.textContent = "+ Tasting List";
      footer.prepend(toggle);
    }
  });

  syncTastingUI();

  document.querySelector("[data-tasting-clear]")?.addEventListener("click", () => {
    saveTastingList([]);
    syncTastingUI();
    showToast("Tasting List cleared.");
  });

  const applyMenuFilters = () => {
    const term = search ? search.value.trim().toLowerCase() : "";
    let visible = 0;

    cards.forEach((card) => {
      const categoryMatch = activeCategory === "all" || card.dataset.category === activeCategory;
      const keywords = `${card.dataset.name || ""} ${card.dataset.region || ""} ${card.dataset.keywords || ""} ${card.textContent}`.toLowerCase();
      const nameMatch = keywords.includes(term);
      const show = categoryMatch && nameMatch;

      card.classList.toggle("is-hidden", !show);
      if (show) {
        visible += 1;
        card.classList.remove("is-filtering-in");
        void card.offsetWidth;
        card.classList.add("is-filtering-in");
      }
    });

    if (count) count.textContent = `${visible} dish${visible === 1 ? "" : "es"} found`;
    if (clearSearch) clearSearch.classList.toggle("is-visible", term.length > 0);
    if (emptyState) emptyState.hidden = visible !== 0;
  };

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      activeCategory = button.dataset.filter;
      filterButtons.forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
      applyMenuFilters();
    });
  });

  if (search) search.addEventListener("input", applyMenuFilters);

  if (clearSearch) {
    clearSearch.addEventListener("click", () => {
      search.value = "";
      search.focus();
      applyMenuFilters();
    });
  }

  document.querySelector("[data-reset-menu]")?.addEventListener("click", () => {
    activeCategory = "all";
    if (search) search.value = "";
    filterButtons.forEach((item) => item.setAttribute("aria-pressed", String(item.dataset.filter === "all")));
    applyMenuFilters();
  });

  /* Dish Notes Quick-View Modal & Tasting Toggle */
  menuGrid.addEventListener("click", (event) => {
    const tastingBtn = event.target.closest("[data-tasting-toggle]");
    if (tastingBtn) {
      const dishTitle = tastingBtn.dataset.tastingToggle;
      const list = getTastingList();
      const exists = list.includes(dishTitle);
      const updated = exists ? list.filter((item) => item !== dishTitle) : [...list, dishTitle];
      saveTastingList(updated);
      syncTastingUI();
      showToast(exists ? `Removed ${dishTitle} from Tasting List.` : `Added ${dishTitle} to Tasting List.`);
      return;
    }

    const trigger = event.target.closest("[data-dish-details]");
    if (!trigger) return;
    const card = trigger.closest(".dish-card");
    if (!card) return;

    const title = card.querySelector(".dish-card__title")?.textContent || "SAVORA Dish";
    const price = card.querySelector(".dish-card__price")?.textContent || "";
    const desc = card.querySelector(".dish-card__desc")?.textContent || "";
    const category = card.querySelector(".category-pill")?.textContent || "South Indian";
    const region = card.dataset.region || "South India";
    const isVeg = Boolean(card.querySelector(".veg-indicator"));
    const img = card.querySelector(".dish-card__media img");
    const pairing = card.dataset.pairing || "Coconut chutney and freshly brewed sambar";
    const spice = card.dataset.spice || "Balanced traditional South Indian tempering";

    openModal({
      imgSrc: img?.src || "",
      imgAlt: img?.alt || title,
      bodyHTML: `
        <div class="modal-header-row">
          <span class="category-pill">${category} • ${region}</span>
          ${isVeg ? '<span class="veg-indicator"><span class="veg-mark"></span>Vegetarian</span>' : ""}
        </div>
        <div class="modal-header-row">
          <h2 id="savora-modal-title">${title}</h2>
          <span class="dish-card__price">${price}</span>
        </div>
        <p>${desc}</p>
        <div class="modal-meta-grid">
          <div class="modal-meta-item">
            <strong>Traditional Pairing</strong>
            <span>${pairing}</span>
          </div>
          <div class="modal-meta-item">
            <strong>Flavour Profile</strong>
            <span>${spice}</span>
          </div>
        </div>
        <p style="font-size:0.82rem;color:var(--color-text-muted);margin-bottom:1.15rem">Note: Prices and dish descriptions are illustrative sample menu content.</p>
        <div class="form-actions">
          <a class="btn btn--primary btn--sm" href="reservation.html">Book a Table to Taste</a>
          <button class="btn btn--outline-dark btn--sm" type="button" data-modal-close>Close</button>
        </div>
      `
    });
  });

  applyMenuFilters();
}

/* --------------------------------------------------------------------------
   6b. Home Page: Interactive Banana-Leaf Guide & Daily Kitchen Rhythm Tabs
   -------------------------------------------------------------------------- */
const leafGuide = document.querySelector("[data-leaf-guide]");
if (leafGuide) {
  const hotspots = [...leafGuide.querySelectorAll(".leaf-hotspot")];
  const courseEl = leafGuide.querySelector("[data-leaf-course]");
  const titleEl = leafGuide.querySelector("[data-leaf-title]");
  const descEl = leafGuide.querySelector("[data-leaf-desc]");

  hotspots.forEach((spot) => {
    spot.addEventListener("click", () => {
      hotspots.forEach((btn) => btn.setAttribute("aria-pressed", String(btn === spot)));
      if (courseEl) courseEl.textContent = spot.dataset.course || "";
      if (titleEl) titleEl.textContent = spot.dataset.title || "";
      if (descEl) descEl.textContent = spot.dataset.desc || "";
    });
  });
}

const rhythmBox = document.querySelector("[data-rhythm]");
if (rhythmBox) {
  const tabs = [...rhythmBox.querySelectorAll('[role="tab"]')];
  const panels = [...rhythmBox.querySelectorAll('[role="tabpanel"]')];

  const activateTab = (targetTab) => {
    tabs.forEach((tab) => tab.setAttribute("aria-selected", String(tab === targetTab)));
    const panelId = targetTab.getAttribute("aria-controls");
    panels.forEach((panel) => {
      panel.hidden = panel.id !== panelId;
    });
  };

  tabs.forEach((tab, idx) => {
    tab.addEventListener("click", () => activateTab(tab));
    tab.addEventListener("keydown", (event) => {
      if (event.key === "ArrowRight") {
        const next = tabs[(idx + 1) % tabs.length];
        next.focus();
        activateTab(next);
      } else if (event.key === "ArrowLeft") {
        const prev = tabs[(idx - 1 + tabs.length) % tabs.length];
        prev.focus();
        activateTab(prev);
      }
    });
  });
}

/* Reservation Page: Tasting List Sync */
const tastingSyncBox = document.querySelector("[data-tasting-sync]");
if (tastingSyncBox) {
  const itemsSpan = tastingSyncBox.querySelector("[data-tasting-sync-items]");
  const prefillBtn = tastingSyncBox.querySelector("[data-tasting-prefill]");
  const clearBtn = tastingSyncBox.querySelector("[data-tasting-clear]");
  const requestsField = document.querySelector("#special-request");

  const refreshSyncBox = () => {
    const list = getTastingList();
    tastingSyncBox.hidden = list.length === 0;
    if (itemsSpan) itemsSpan.textContent = list.join(", ");
  };

  prefillBtn?.addEventListener("click", () => {
    const list = getTastingList();
    if (!requestsField || list.length === 0) return;
    const prefix = `Interested in tasting: ${list.join(", ")}`;
    requestsField.value = requestsField.value.trim()
      ? `${requestsField.value.trim()}\n${prefix}`
      : prefix;
    requestsField.focus();
    showToast("Tasting List added to Special Requests.");
  });

  clearBtn?.addEventListener("click", () => {
    saveTastingList([]);
    refreshSyncBox();
    showToast("Tasting List cleared.");
  });

  refreshSyncBox();
}

/* --------------------------------------------------------------------------
   7. About Page: Interactive Gallery Lightbox
   -------------------------------------------------------------------------- */
document.querySelectorAll("[data-gallery-lightbox] .gallery-item").forEach((item) => {
  item.addEventListener("click", () => {
    const img = item.querySelector("img");
    const caption = item.querySelector(".gallery-item__caption")?.textContent || "SAVORA Gallery";
    const detail = item.dataset.detail || "Inspired by South Indian culinary heritage and warm dining hospitality.";

    openModal({
      imgSrc: img?.src || "",
      imgAlt: img?.alt || caption,
      bodyHTML: `
        <span class="eyebrow">SAVORA Gallery</span>
        <h2 id="savora-modal-title" style="margin-bottom:0.5rem">${caption}</h2>
        <p style="color:var(--color-text-muted);margin-bottom:1.25rem">${detail}</p>
        <button class="btn btn--secondary btn--sm" type="button" data-modal-close>Close Preview</button>
      `
    });
  });
});

/* --------------------------------------------------------------------------
   8. Home Page: Testimonial Carousel (Buttons, Dots, Keyboard & Auto-Play)
   -------------------------------------------------------------------------- */
const carousel = document.querySelector("[data-carousel]");
if (carousel) {
  const track = carousel.querySelector("[data-carousel-track]");
  const slides = [...carousel.querySelectorAll(".testimonial-slide")];
  const dotsContainer = carousel.querySelector("[data-carousel-dots]");
  const prev = carousel.querySelector("[data-carousel-prev]");
  const next = carousel.querySelector("[data-carousel-next]");
  let index = 0;
  let autoTimer = null;

  slides.forEach((_, dotIndex) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "carousel__dot";
    dot.setAttribute("aria-label", `Go to testimonial ${dotIndex + 1}`);
    dot.addEventListener("click", () => show(dotIndex));
    dotsContainer.appendChild(dot);
  });

  const dots = [...dotsContainer.children];

  const show = (nextIndex) => {
    index = (nextIndex + slides.length) % slides.length;
    track.style.transform = `translateX(-${index * 100}%)`;
    dots.forEach((dot, dotIndex) => dot.setAttribute("aria-selected", String(dotIndex === index)));
  };

  prev?.addEventListener("click", () => show(index - 1));
  next?.addEventListener("click", () => show(index + 1));

  carousel.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") show(index - 1);
    if (event.key === "ArrowRight") show(index + 1);
  });

  const startAuto = () => {
    if (prefersReducedMotion) return;
    stopAuto();
    autoTimer = setInterval(() => show(index + 1), 6500);
  };

  const stopAuto = () => {
    if (autoTimer) clearInterval(autoTimer);
  };

  carousel.addEventListener("mouseenter", stopAuto);
  carousel.addEventListener("mouseleave", startAuto);
  carousel.addEventListener("focusin", stopAuto);
  carousel.addEventListener("focusout", startAuto);

  show(0);
  startAuto();
}

/* --------------------------------------------------------------------------
   9. Accessible Accordion (Reservation FAQ)
   -------------------------------------------------------------------------- */
document.querySelectorAll("[data-accordion]").forEach((accordion) => {
  const triggers = accordion.querySelectorAll(".accordion-trigger");
  triggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const expanded = trigger.getAttribute("aria-expanded") === "true";
      const panelId = trigger.getAttribute("aria-controls");
      const panel = panelId ? document.getElementById(panelId) : trigger.nextElementSibling;
      trigger.setAttribute("aria-expanded", String(!expanded));
      if (panel) panel.hidden = expanded;
    });
  });
});

/* --------------------------------------------------------------------------
   10. Reservation & Contact Forms: Validation & Demo Confirmation Summaries
   -------------------------------------------------------------------------- */
const escapeHTML = (value) =>
  String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const setFieldError = (field, message) => {
  field.setAttribute("aria-invalid", message ? "true" : "false");
  const error = document.querySelector(`[data-error-for="${field.id}"]`);
  if (error) error.textContent = message;
};

const isValidIndianPhone = (value) => /^(?:\+91[-\s]?|0)?[6-9]\d{9}$/.test(value.replace(/[\s()-]/g, ""));

const reservationForm = document.querySelector("#reservation-form");
if (reservationForm) {
  const dateInput = reservationForm.querySelector("#reservation-date");
  const today = new Date();
  const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().split("T")[0];
  dateInput.min = localToday;

  reservationForm.addEventListener("submit", (event) => {
    event.preventDefault();
    let valid = true;

    [...reservationForm.querySelectorAll(".form-control")].forEach((field) => setFieldError(field, ""));

    const name = reservationForm.elements.fullName;
    if (name.value.trim().length < 2) {
      setFieldError(name, "Please enter your full name (at least 2 characters).");
      valid = false;
    }

    const phone = reservationForm.elements.phone;
    if (!isValidIndianPhone(phone.value)) {
      setFieldError(phone, "Enter a valid 10-digit Indian mobile number (e.g. +91 98765 43210).");
      valid = false;
    }

    const email = reservationForm.elements.email;
    if (email.value.trim() && !email.validity.valid) {
      setFieldError(email, "Please enter a valid email address.");
      valid = false;
    }

    if (!dateInput.value) {
      setFieldError(dateInput, "Please choose a reservation date.");
      valid = false;
    } else if (dateInput.value < localToday) {
      setFieldError(dateInput, "Reservation date cannot be in the past.");
      valid = false;
    }

    const time = reservationForm.elements.time;
    if (!time.value) {
      setFieldError(time, "Please choose a preferred dining time.");
      valid = false;
    }

    const guests = reservationForm.elements.guests;
    if (!guests.value) {
      setFieldError(guests, "Please select the number of guests.");
      valid = false;
    }

    if (!valid) {
      reservationForm.querySelector('[aria-invalid="true"]')?.focus();
      return;
    }

    const summary = document.querySelector("[data-reservation-summary]");
    const values = [
      ["Full Name", name.value.trim()],
      ["Phone Number", phone.value.trim()],
      ["Email Address", email.value.trim() || "Not provided"],
      ["Reservation Date", new Date(`${dateInput.value}T00:00:00`).toLocaleDateString("en-IN", { dateStyle: "long" })],
      ["Preferred Time", time.value],
      ["Guests", guests.value],
      ["Special Requests", reservationForm.elements.requests.value.trim() || "None"]
    ];

    summary.innerHTML = values
      .map(([label, value]) => `<div class="summary-list__row"><dt>${label}</dt><dd>${escapeHTML(value)}</dd></div>`)
      .join("");

    const confirmation = document.querySelector("#reservation-confirmation");
    confirmation.hidden = false;
    confirmation.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "nearest" });
    confirmation.focus();
  });

  reservationForm.addEventListener("reset", () => resetFormState(reservationForm));

  document.querySelector("[data-edit-reservation]")?.addEventListener("click", () => {
    const confirmation = document.querySelector("#reservation-confirmation");
    if (confirmation) confirmation.hidden = true;
    reservationForm.elements.fullName?.focus();
  });
}

const contactForm = document.querySelector("#contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    let valid = true;

    [...contactForm.querySelectorAll(".form-control")].forEach((field) => setFieldError(field, ""));

    const name = contactForm.elements.name;
    const email = contactForm.elements.email;
    const subject = contactForm.elements.subject;
    const message = contactForm.elements.message;

    if (name.value.trim().length < 2) {
      setFieldError(name, "Please enter your name (at least 2 characters).");
      valid = false;
    }
    if (!email.value.trim() || !email.validity.valid) {
      setFieldError(email, "Please enter a valid email address.");
      valid = false;
    }
    if (subject.value.trim().length < 2) {
      setFieldError(subject, "Please enter a subject.");
      valid = false;
    }
    if (message.value.trim().length < 10) {
      setFieldError(message, "Please enter at least 10 characters.");
      valid = false;
    }

    if (!valid) {
      contactForm.querySelector('[aria-invalid="true"]')?.focus();
      return;
    }

    const summary = document.querySelector("[data-contact-summary]");
    if (summary) {
      const rows = [
        ["Name", name.value.trim()],
        ["Email", email.value.trim()],
        ["Subject", subject.value.trim()],
        ["Message Preview", message.value.trim()]
      ];
      summary.innerHTML = rows
        .map(([label, value]) => `<div class="summary-list__row"><dt>${label}</dt><dd>${escapeHTML(value)}</dd></div>`)
        .join("");
    }

    const confirmation = document.querySelector("#contact-confirmation");
    confirmation.hidden = false;
    confirmation.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "nearest" });
    confirmation.focus();
  });

  contactForm.addEventListener("reset", () => resetFormState(contactForm));
}

function resetFormState(form) {
  setTimeout(() => {
    form.querySelectorAll("[aria-invalid]").forEach((field) => setFieldError(field, ""));
    const confirmation = form.nextElementSibling;
    if (confirmation?.classList.contains("confirmation-card")) confirmation.hidden = true;
  }, 0);
}

document.querySelectorAll("[data-form-reset]").forEach((button) => {
  button.addEventListener("click", () => {
    const form = button.closest("form") || button.closest(".form-card")?.querySelector("form");
    if (form) {
      form.reset();
      showToast("Form cleared.");
    }
  });
});

document.querySelectorAll("[data-demo-link]").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    const label = link.textContent.trim();
    showToast(`${label} link is a portfolio placeholder — connect your live profile URL before publishing.`);
  });
});

const mapToggle = document.querySelector("[data-map-toggle]");
if (mapToggle) {
  mapToggle.addEventListener("click", () => {
    const note = document.querySelector("[data-map-note]");
    const open = note.hidden;
    note.hidden = !open;
    mapToggle.setAttribute("aria-expanded", String(open));
    mapToggle.textContent = open ? "Hide Map Setup Instructions" : "Show Map Setup Instructions";
  });
}
