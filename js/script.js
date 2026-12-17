/* Update this value when CfHE publishes the official registration destination. */
const REGISTRATION_URL = "";

const menuToggle = document.querySelector(".menu-toggle");
const menu = document.querySelector("#primary-menu");
const header = document.querySelector(".site-header");

function closeMenu() {
  if (!menuToggle || !menu) return;
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation menu");
  menu.classList.remove("is-open");
}

menuToggle?.addEventListener("click", () => {
  const expanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!expanded));
  menuToggle.setAttribute("aria-label", expanded ? "Open navigation menu" : "Close navigation menu");
  menu.classList.toggle("is-open", !expanded);
});

menu?.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
document.addEventListener("keydown", (event) => { if (event.key === "Escape") closeMenu(); });
window.addEventListener("resize", () => { if (window.innerWidth > 820) closeMenu(); });

document.querySelectorAll(".module-trigger").forEach((trigger) => {
  trigger.addEventListener("click", () => {
    const wasExpanded = trigger.getAttribute("aria-expanded") === "true";
    document.querySelectorAll(".module-trigger").forEach((item) => {
      item.setAttribute("aria-expanded", "false");
      const panel = document.getElementById(item.getAttribute("aria-controls"));
      if (panel) panel.hidden = true;
    });
    trigger.setAttribute("aria-expanded", String(!wasExpanded));
    const panel = document.getElementById(trigger.getAttribute("aria-controls"));
    if (panel) panel.hidden = wasExpanded;
  });
});

const reveals = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: "0px 0px -20px 0px" });
  reveals.forEach((element) => revealObserver.observe(element));
} else {
  reveals.forEach((element) => element.classList.add("is-visible"));
}

const backToTop = document.querySelector(".back-to-top");
const updateBackToTop = () => backToTop?.classList.toggle("visible", window.scrollY > 500);
window.addEventListener("scroll", updateBackToTop, { passive: true });
updateBackToTop();
backToTop?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

if (REGISTRATION_URL) {
  document.querySelectorAll('a[href="#register"], a[href="#registration-note"]').forEach((link) => {
    link.href = REGISTRATION_URL;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  });
  document.querySelector(".register-note")?.remove();
}

const year = document.querySelector("#year");
if (year) year.textContent = String(new Date().getFullYear());

const syllabusDialog = document.querySelector("#syllabus-preview");
let syllabusTrigger = null;
document.querySelectorAll("[data-open-syllabus]").forEach((button) => button.addEventListener("click", () => {
  syllabusTrigger = button;
  syllabusDialog?.showModal();
}));
document.querySelectorAll("[data-close-syllabus]").forEach((button) => button.addEventListener("click", () => syllabusDialog?.close()));
syllabusDialog?.addEventListener("click", (event) => {
  if (event.target === syllabusDialog) syllabusDialog.close();
});
syllabusDialog?.addEventListener("close", () => syllabusTrigger?.focus());

// Keep the sticky header visually compact after the first scroll.
window.addEventListener("scroll", () => header?.classList.toggle("scrolled", window.scrollY > 12), { passive: true });
