// Adds .is-in the first time an element comes into view. Targets: [data-reveal] (groups whose children are styled with
// `.is-in .child`), .reveal, .rise, .mask, .pop, .blur-in. `data-stagger` on a parent numbers its children (--i: 0, 1…)
// so CSS can delay them: transition-delay: calc(var(--i) * 60ms).
// Also adds the `js` class to <html>, so hidden-before-reveal states only apply when this script runs.

const TARGETS = "[data-reveal], .reveal, .rise, .mask, .pop, .blur-in";

export function initReveal({ rootMargin = "0px 0px -8% 0px", threshold = 0.08 } = {}) {
  document.documentElement.classList.add("js");
  document.querySelectorAll("[data-stagger]").forEach((parent) => {
    Array.from(parent.children).forEach((child, index) => child.style.setProperty("--i", String(index)));
  });
  const targets = Array.from(document.querySelectorAll(TARGETS));
  if (!("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("is-in"));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("is-in");
      observer.unobserve(entry.target);
    }
  }, { rootMargin, threshold });
  targets.forEach((el) => observer.observe(el));
}
