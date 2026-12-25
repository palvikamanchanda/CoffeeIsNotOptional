/* ==========================================================================
   COFFEE IS NOT OPTIONAL — Shared Interactive Behavior
   Handles mobile nav, recipe filtering & modals, barista interviews,
   review tabs, print lightbox, coffee fact rotator, and newsletter form.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initMobileNav();
  initActiveNav();
  initNewsletter();
  initHomeHighlights();
  initRecipesPage();
  initConversationsPage();
  initReviewsPage();
  initPrintsPage();
  initNotesPage();
  initModalCloseHandlers();
});

/* Mobile Navigation */
function initMobileNav() {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav-links");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    nav.classList.toggle("open");
    const expanded = nav.classList.contains("open");
    toggle.setAttribute("aria-expanded", String(expanded));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => nav.classList.remove("open"));
  });
}

/* Highlight Active Link */
function initActiveNav() {
  const path = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach((link) => {
    const href = link.getAttribute("href");
    if (href === path) {
      link.classList.add("active");
    }
  });
}

/* Newsletter Signup (Front-end confirmation) */
function initNewsletter() {
  const form = document.querySelector(".newsletter-form");
  const msg = document.querySelector(".newsletter-msg");
  if (!form || !msg) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const input = form.querySelector("input[type='email']");
    if (!input || !input.value.trim()) return;
    msg.textContent = "Welcome to the Morning Dispatch — see you in your inbox.";
    input.value = "";
  });
}

/* Modal Helpers */
function openModal(html, isLightbox = false) {
  let backdrop = document.getElementById("site-modal-backdrop");
  if (!backdrop) {
    backdrop = document.createElement("div");
    backdrop.id = "site-modal-backdrop";
    backdrop.className = "modal-backdrop";
    backdrop.innerHTML = `<div class="modal" role="dialog" aria-modal="true"><button class="modal-close" aria-label="Close modal">&times;</button><div id="site-modal-content"></div></div>`;
    document.body.appendChild(backdrop);

    backdrop.querySelector(".modal-close").addEventListener("click", closeModal);
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeModal();
    });
  }

  const modal = backdrop.querySelector(".modal");
  modal.classList.toggle("modal--lightbox", isLightbox);
  backdrop.querySelector("#site-modal-content").innerHTML = html;
  backdrop.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  const backdrop = document.getElementById("site-modal-backdrop");
  if (!backdrop) return;
  backdrop.classList.remove("open");
  document.body.style.overflow = "";
}

function initModalCloseHandlers() {
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });
}

/* Home Page Dynamic Fact Rotator */
function initHomeHighlights() {
  const factEl = document.getElementById("home-fact-text");
  const nextBtn = document.getElementById("home-next-fact");
  if (!factEl || typeof COFFEE_DATA === "undefined") return;

  let index = 0;
  factEl.textContent = COFFEE_DATA.facts[index];

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      index = (index + 1) % COFFEE_DATA.facts.length;
      factEl.textContent = COFFEE_DATA.facts[index];
    });
  }
}

/* Poster SVG helper */
function getPosterSVG() {
  return `
    <svg class="poster-svg" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true">
      <circle cx="50" cy="50" r="38" opacity="0.45"></circle>
      <path d="M50 18 C36 32, 36 68, 50 82 C64 68, 64 32, 50 18 Z"></path>
      <path d="M50 18 C46 38, 54 62, 50 82" opacity="0.8"></path>
    </svg>
  `;
}

/* Recipes Page */
function initRecipesPage() {
  const grid = document.getElementById("recipes-grid");
  if (!grid || typeof COFFEE_DATA === "undefined") return;

  const filterBar = document.getElementById("recipe-filters");
  let activeCategory = "All";

  function render() {
    const items = activeCategory === "All"
      ? COFFEE_DATA.recipes
      : COFFEE_DATA.recipes.filter((r) => r.category === activeCategory);

    grid.innerHTML = items
      .map(
        (r) => `
      <article class="card">
        <div class="card-media">
          <img src="${r.image}" alt="${r.title}" loading="lazy" />
          <span class="card-label card-label--sage">${r.category}</span>
        </div>
        <div class="card-body">
          <h3 class="card-title">${r.title}</h3>
          <p class="card-excerpt">${r.excerpt}</p>
          <div class="card-meta">
            <span>${r.ratio} · ${r.time}</span>
            <button class="text-link" data-recipe-id="${r.id}">Read Recipe →</button>
          </div>
        </div>
      </article>`
      )
      .join("");

    grid.querySelectorAll("[data-recipe-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const recipe = COFFEE_DATA.recipes.find((r) => r.id === btn.dataset.recipeId);
        if (!recipe) return;
        openModal(`
          <span class="eyebrow eyebrow--sage">${recipe.category}</span>
          <h2 class="section-title">${recipe.title}</h2>
          <p class="section-subtitle">${recipe.excerpt}</p>
          <div class="modal-specs">
            <div><span class="modal-spec-label">Ratio</span><span class="modal-spec-value">${recipe.ratio}</span></div>
            <div><span class="modal-spec-label">Grind</span><span class="modal-spec-value">${recipe.grind}</span></div>
            <div><span class="modal-spec-label">Temp</span><span class="modal-spec-value">${recipe.temp}</span></div>
            <div><span class="modal-spec-label">Time</span><span class="modal-spec-value">${recipe.time}</span></div>
          </div>
          <h3 class="modal-section-heading">Ingredients</h3>
          <ul class="modal-list">
            ${recipe.ingredients.map((i) => `<li>${i}</li>`).join("")}
          </ul>
          <h3 class="modal-section-heading">Method</h3>
          <ol class="modal-list modal-list--ordered">
            ${recipe.steps.map((s) => `<li>${s}</li>`).join("")}
          </ol>
        `);
      });
    });
  }

  if (filterBar) {
    filterBar.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        filterBar.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        activeCategory = btn.dataset.filter;
        render();
      });
    });
  }

  render();
}

/* Conversations Page */
function initConversationsPage() {
  const grid = document.getElementById("interviews-grid");
  if (!grid || typeof COFFEE_DATA === "undefined") return;

  grid.innerHTML = COFFEE_DATA.interviews
    .map(
      (person) => `
    <article class="card">
      <div class="card-media">
        <img src="${person.image}" alt="${person.name}" loading="lazy" />
        <span class="card-label card-label--plum">Barista Talk</span>
      </div>
      <div class="card-body">
        <span class="eyebrow eyebrow--plum">${person.role}</span>
        <h3 class="card-title">${person.name}</h3>
        <p class="font-script" style="font-size:1.75rem; color:var(--plum); margin-bottom:10px;">“${person.quote}”</p>
        <p class="card-excerpt">${person.excerpt}</p>
        <div class="card-meta">
          <span>3 min read</span>
          <button class="text-link" data-interview-id="${person.id}">Read Interview →</button>
        </div>
      </div>
    </article>`
    )
    .join("");

  grid.querySelectorAll("[data-interview-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const p = COFFEE_DATA.interviews.find((item) => item.id === btn.dataset.interviewId);
      if (!p) return;
      openModal(`
        <span class="eyebrow eyebrow--plum">${p.role}</span>
        <h2 class="section-title">${p.name}</h2>
        <div class="quote-block">
          <p>“${p.quote}”</p>
          <span class="quote-author">${p.name}</span>
        </div>
        <div class="interview-qa">
          ${p.qa
            .map(
              (item) => `
            <h3 class="interview-q">${item.q}</h3>
            <p class="interview-a">${item.a}</p>
          `
            )
            .join("")}
        </div>
      `);
    });
  });
}

/* Reviews Page */
function initReviewsPage() {
  const grid = document.getElementById("reviews-grid");
  const tabs = document.getElementById("review-tabs");
  if (!grid || !tabs || typeof COFFEE_DATA === "undefined") return;

  let activeTab = "beans";

  function render() {
    const items = COFFEE_DATA.reviews[activeTab];
    const badgeLabel = activeTab === "beans" ? "Roasted Bean" : "Café Review";

    grid.innerHTML = items
      .map(
        (item) => `
      <article class="card">
        <div class="card-media">
          <img src="${item.image}" alt="${item.title}" loading="lazy" />
          <span class="card-label card-label--ocean">${badgeLabel}</span>
        </div>
        <div class="card-body">
          <span class="eyebrow eyebrow--ocean">${item.roaster} · ${item.origin}</span>
          <h3 class="card-title">${item.title}</h3>
          <div class="spec-row">
            ${item.notes.map((n) => `<span class="tag">${n}</span>`).join("")}
          </div>
          <p class="card-excerpt">${item.verdict}</p>
          <div class="card-meta">
            <span>${item.roast}</span>
            <span class="rating">${item.rating}</span>
          </div>
        </div>
      </article>`
      )
      .join("");
  }

  tabs.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      tabs.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active--ocean"));
      btn.classList.add("active--ocean");
      activeTab = btn.dataset.tab;
      render();
    });
  });

  render();
}

/* Prints Gallery Page */
function initPrintsPage() {
  const grid = document.getElementById("prints-grid");
  if (!grid || typeof COFFEE_DATA === "undefined") return;

  grid.innerHTML = COFFEE_DATA.prints
    .map(
      (print) => `
    <div>
      <div class="print-frame" data-print-id="${print.id}">
        <div class="poster ${print.theme}">
          <span class="poster-kicker">${print.kicker}</span>
          <div>
            ${getPosterSVG()}
            <div class="poster-rule"></div>
            <div class="poster-art">${print.artTitle}</div>
            <div class="poster-art-script">${print.script}</div>
          </div>
          <span class="poster-caption">${print.caption}</span>
        </div>
      </div>
      <div class="print-info">
        <h3>${print.title}</h3>
        <p>${print.format}</p>
      </div>
    </div>`
    )
    .join("");

  grid.querySelectorAll("[data-print-id]").forEach((frame) => {
    frame.addEventListener("click", () => {
      const print = COFFEE_DATA.prints.find((p) => p.id === frame.dataset.printId);
      if (!print) return;
      openModal(
        `
        <div class="poster ${print.theme}" style="margin: 0 auto 20px; max-width: 340px;">
          <span class="poster-kicker">${print.kicker}</span>
          <div>
            ${getPosterSVG()}
            <div class="poster-rule"></div>
            <div class="poster-art">${print.artTitle}</div>
            <div class="poster-art-script">${print.script}</div>
          </div>
          <span class="poster-caption">${print.caption}</span>
        </div>
        <h3 class="font-display" style="font-size:1.1rem; margin-bottom:4px;">${print.title}</h3>
        <p style="font-style:italic; color:var(--muted);">${print.format} — Gallery Preview</p>
      `,
        true
      );
    });
  });
}

/* Notes & Facts Page */
function initNotesPage() {
  const newsEl = document.getElementById("news-list");
  const factsEl = document.getElementById("facts-grid");
  if (typeof COFFEE_DATA === "undefined") return;

  if (newsEl) {
    newsEl.innerHTML = COFFEE_DATA.news
      .map(
        (item) => `
      <article class="news-item">
        <div class="news-date">${item.date}</div>
        <h3>${item.title}</h3>
        <p>${item.summary}</p>
      </article>`
      )
      .join("");
  }

  if (factsEl) {
    factsEl.innerHTML = COFFEE_DATA.facts
      .map(
        (fact, idx) => `
      <article class="card" style="padding:26px;">
        <span class="eyebrow eyebrow--sage">Fact 0${idx + 1}</span>
        <p style="font-style:italic; font-size:1.08rem; color:var(--ink-soft);">${fact}</p>
      </article>`
      )
      .join("");
  }
}
