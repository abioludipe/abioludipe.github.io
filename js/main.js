/* =========================================================
   Site behaviour: you shouldn't need to edit this file.
   ========================================================= */

const STATUS_LABELS = {
  live: { text: "Demo ready", cls: "badge--live" },
  progress: { text: "In progress", cls: "badge--progress" },
  client: { text: "Delivered", cls: "badge--client" }
};
const CATEGORY_LABELS = { automation: "AI Automation", data: "Data Engineering" };

// Escape text so project content can't break the page
function esc(str) {
  return String(str).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

// 1. Build the project cards from js/projects.js
function renderProjects() {
  const grid = document.getElementById("projects");
  if (!grid || typeof PROJECTS === "undefined") return;

  grid.innerHTML = PROJECTS.map((p) => {
    const status = STATUS_LABELS[p.status] || STATUS_LABELS.live;
    const links = (p.links || []).filter((l) => l.url && l.url !== "#");
    return `
      <article class="project reveal" data-category="${esc(p.category)}">
        <div class="project__top">
          <span class="project__cat">${esc(CATEGORY_LABELS[p.category] || p.category)}</span>
          <span class="badge ${status.cls}">${status.text}</span>
        </div>
        <h3>${esc(p.title)}</h3>
        <p class="project__desc">${esc(p.summary)}</p>
        ${p.result ? `<p class="project__result">${esc(p.result)}</p>` : ""}
        <ul class="project__tags">${(p.tags || []).map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
        ${links.length ? `<div class="project__links">${links
          .map((l) => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} →</a>`)
          .join("")}</div>` : ""}
      </article>`;
  }).join("");
}

// 2. Filter buttons (All / AI Automation / Data Engineering)
function setupFilters() {
  const buttons = document.querySelectorAll(".filter");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      const filter = btn.dataset.filter;
      document.querySelectorAll(".project").forEach((card) => {
        const show = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !show);
        if (show) card.classList.add("is-visible");
      });
    });
  });
}

// 3. Mobile menu
function setupNav() {
  const toggle = document.querySelector(".nav__toggle");
  const links = document.querySelector(".nav__links");
  if (!toggle || !links) return;
  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", open);
  });
  links.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      links.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    })
  );
}

// 4. Fade-in on scroll
function setupReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  items.forEach((el) => observer.observe(el));
}

// 5. Footer year
function setYear() {
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
}

document.addEventListener("DOMContentLoaded", () => {
  renderProjects();
  setupFilters();
  setupNav();
  setupReveal();
  setYear();
});
