// Text and character motion: words that blur in, letters typed in, word pills that swap with a width glide, and
// characters that arrive in a puff of smoke. Styles live in motion.css (.blur-in .w, .type span, .pill, .poof).

const PILL_OUT_MS = 220;
const PILL_TYPE_AFTER_MS = 300;
const PILL_RESIZE_MS = 520;
const POOF_PARTICLES = [
  [-62, -40, 1.6], [58, -46, 1.7], [-78, 6, 1.4], [80, 10, 1.5], [-40, 44, 1.3],
  [44, 46, 1.4], [0, -66, 1.9], [-14, 30, 1.2], [20, -20, 1.25],
];

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Wrap each word of `el` in <span class="w" style="--d"> so .blur-in can stagger them (90ms apart by default). */
export function splitWords(el, { every = 90, start = 0 } = {}) {
  const words = el.textContent.trim().split(/\s+/);
  el.replaceChildren(...words.flatMap((word, index) => {
    const span = document.createElement("span");
    span.className = "w";
    span.textContent = word;
    span.style.setProperty("--d", `${start + index * every}ms`);
    return index < words.length - 1 ? [span, document.createTextNode(" ")] : [span];
  }));
}

/** Replace the text of `el` with letter spans that animate in `every` ms apart (needs .type on the element). */
export function typeLetters(el, text, { every = 22 } = {}) {
  const spans = Array.from(text).map((letter, index) => {
    const span = document.createElement("span");
    span.textContent = letter;
    span.style.animationDelay = `${index * every}ms`;
    return span;
  });
  el.replaceChildren(...spans);
}

/** Swap a pill (<span class="pill"><img><span class="pill-label"></span></span>) to a new label and icon. */
export function swapPill(pill, label, iconSrc, { every = 38 } = {}) {
  const labelEl = pill.querySelector(".pill-label");
  const icon = pill.querySelector("img");
  const fromWidth = pill.getBoundingClientRect().width;
  pill.classList.add("is-out");
  setTimeout(() => {
    const spans = Array.from(label).map((letter) => {
      const span = document.createElement("span");
      span.textContent = letter;
      return span;
    });
    labelEl.replaceChildren(...spans);
    if (icon && iconSrc) icon.src = iconSrc;
    pill.style.width = "";
    const toWidth = pill.getBoundingClientRect().width; // measure the natural new width, then glide to it
    pill.style.width = `${fromWidth}px`;
    void pill.offsetWidth;
    pill.style.width = `${toWidth}px`;
    pill.classList.remove("is-out");
    spans.forEach((span, index) => setTimeout(() => span.classList.add("in"), PILL_TYPE_AFTER_MS + index * every));
    setTimeout(() => { pill.style.width = ""; }, PILL_RESIZE_MS + PILL_TYPE_AFTER_MS);
  }, PILL_OUT_MS);
}

/** Round-robin pills: one pill changes every `every` ms. words[slot] = [[label, iconSrc], …]. */
export function cyclePills(pills, words, { every = 1400, firstDelay = 4400 } = {}) {
  if (reduced() || !pills.length) return;
  const positions = pills.map(() => 0);
  let turn = 0;
  const swap = () => {
    const slot = turn % pills.length;
    turn += 1;
    positions[slot] = (positions[slot] + 1) % words[slot].length;
    swapPill(pills[slot], ...words[slot][positions[slot]]);
  };
  setTimeout(() => { swap(); setInterval(swap, every); }, firstDelay);
}

/** Burst of smoke puffs from the centre of `container` (creates the .poof element on first use). */
export function poof(container) {
  let cloud = container.querySelector(":scope > .poof");
  if (!cloud) {
    cloud = document.createElement("span");
    cloud.className = "poof";
    cloud.setAttribute("aria-hidden", "true");
    cloud.append(...POOF_PARTICLES.map(([x, y, s]) => {
      const puff = document.createElement("i");
      puff.style.cssText = `--px:${x}px;--py:${y}px;--ps:${s}`;
      return puff;
    }));
    container.append(cloud);
  }
  cloud.classList.remove("is-go");
  void cloud.offsetWidth;
  cloud.classList.add("is-go");
}

/** Show characters (<img class="char">) one at a time in a puff, optionally typing each one's data-name into nameEl. */
export function cycleWithPoof(container, { every = 1600, firstHold = 3300, arrive = 900, nameEl = null } = {}) {
  const chars = Array.from(container.querySelectorAll(".char"));
  if (!chars.length) return;
  let current = -1;
  const show = (index) => {
    if (current >= 0) chars[current].classList.remove("is-on");
    current = index;
    chars[current].classList.add("is-on");
    if (!reduced()) poof(container);
    if (nameEl) setTimeout(() => typeLetters(nameEl, chars[current].dataset.name || ""), 420);
  };
  if (reduced() || chars.length < 2) {
    show(0);
    return;
  }
  setTimeout(() => {
    show(0);
    setTimeout(() => { show(1); setInterval(() => show((current + 1) % chars.length), every); }, firstHold);
  }, arrive);
}
