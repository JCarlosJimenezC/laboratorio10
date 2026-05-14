const LOGOS = [
  { big: "UCR", small: "LIBRE\nACOSO" },
  { big: "UCR", small: "LIBRE DE\nACOSO SEXUAL" },
  { big: "SG",  small: "SEDE GUANACASTE\nEN CONTRA DEL\nACOSO SEXUAL" },
];

const animateLetters = (text, badgeIndex = 0) =>
  [...text].map((char, i) => {
    const span = document.createElement("span");
    span.classList.add("letter");
    span.style.setProperty("--i", i);
    span.style.setProperty("--badge-index", badgeIndex);
    span.textContent = char === " " ? "\u00A0" : char;
    return span;
  });

const template = document.createElement("template");
template.innerHTML = `
<style>
  :host {
    /* ── Variables CSS públicas (customizables desde fuera) ── */
    --campaign-bg:             #e8901a;
    --campaign-badge-cyan:     #3ab3e0;
    --campaign-badge-purple:   #5b2d8e;
    --campaign-excl-purple:    #5b2d8e;
    --campaign-excl-cyan:      #3ab3e0;
    --campaign-footer-bg:      #1a1a2e;
    --campaign-message-color:  #5b2d8e;
    --campaign-radius:         0.75rem;
    --campaign-font:           "Segoe UI", "Helvetica Neue", Arial, sans-serif;

    display: block;
    max-width: 32rem;
    width: 100%;
  }

  @keyframes letterPop {
    from { opacity: 0; transform: scale(0.3) rotate(-12deg); }
    to   { opacity: 1; transform: scale(1)   rotate(0deg); }
  }
  @keyframes exclPulse {
    0%, 100% { transform: scale(1); }
    50%      { transform: scale(1.25); filter: drop-shadow(0 0 8px currentColor); }
  }
  @keyframes badgeSlide {
    from { opacity: 0; transform: translateX(-1.5rem) skewX(-4deg); }
    to   { opacity: 1; transform: translateX(0) skewX(0); }
  }
  @keyframes floatSignAlt {
    0%   { transform: translateY(0px)   rotate(0deg); }
    30%  { transform: translateY(-8px)  rotate(-0.5deg); }
    60%  { transform: translateY(-14px) rotate(0.3deg); }
    100% { transform: translateY(0px)   rotate(0deg); }
  }
  @keyframes slideFromLeft {
    from { opacity: 0; transform: translateX(-4rem); }
    to   { opacity: 1; transform: translateX(0); }
  }
  @keyframes fadeInUp {
    from { opacity: 0; transform: translateY(1.5rem); }
    to   { opacity: 1; transform: translateY(0); }
  }

  .sign {
    background-color: var(--campaign-bg);
    border-radius:    var(--campaign-radius);
    box-shadow: 0 0.5rem 2rem rgba(0, 0, 0, 0.45);
    overflow: hidden;
    font-family: var(--campaign-font);
    animation:
      slideFromLeft 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94) 0.35s both,
      floatSignAlt 6s ease-in-out 1.2s infinite;
    transition: transform 0.35s ease, box-shadow 0.35s ease;
  }
  .sign:hover {
    transform: translateY(-8px) scale(1.02);
    box-shadow: 0 1.4rem 3.5rem rgba(0, 0, 0, 0.6);
  }

  /* ── Header (renderizado en Shadow DOM) ── */
  .campaign-header {
    padding: 1.25rem 1.25rem 0.5rem;
    display: flex;
    flex-direction: column;
    gap: 0.3rem;
  }
  .campaign-title-line {
    display: flex;
    align-items: center;
    gap: 0.35rem;
  }
  .campaign-excl {
    font-size: clamp(2rem, 5vw, 2.8rem);
    font-weight: 900;
    line-height: 1;
  }
  .campaign-excl--purple { color: var(--campaign-excl-purple); }
  .campaign-excl--cyan   { color: var(--campaign-excl-cyan); }
  .excl-pulse {
    display: inline-block;
    animation: exclPulse 1.8s ease-in-out 1.5s infinite;
  }
  .campaign-badge {
    font-size: clamp(1.4rem, 3.2vw, 1.9rem);
    font-weight: 900;
    color: white;
    padding: 0.1em 0.4em;
    border-radius: 3px;
    letter-spacing: 0.05em;
    line-height: 1.25;
    animation: badgeSlide 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94) both;
    animation-delay: calc(var(--badge-index, 0) * 0.3s);
    transition: transform 0.2s ease, filter 0.2s ease, box-shadow 0.2s ease;
    cursor: default;
  }
  .campaign-badge:hover {
    transform: scale(1.1) rotate(-2deg);
    filter: brightness(1.2);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.4);
  }
  .campaign-badge--cyan   { background: var(--campaign-badge-cyan); }
  .campaign-badge--purple { background: var(--campaign-badge-purple); }
  .letter {
    display: inline-block;
    animation: letterPop 0.35s cubic-bezier(0.34, 1.56, 0.64, 1) both;
    animation-delay: calc(var(--badge-index, 0) * 0.3s + var(--i, 0) * 0.055s);
  }

  /* ── Slot "message" ── */
  .message-wrapper {
    padding: 0.75rem 1.25rem 0;
    text-align: center;
  }
  ::slotted([slot="message"]) {
    font-size: clamp(1rem, 2.6vw, 1.35rem);
    font-weight: 700;
    color: var(--campaign-message-color);
    text-align: center;
    line-height: 1.3;
    display: block;
    cursor: default;
    transition: transform 0.25s ease, color 0.2s ease;
  }
  ::slotted([slot="message"]:hover) {
    transform: scale(1.05);
    color: var(--campaign-excl-purple);
  }

  /* ── Slot "image" ── */
  .image-wrapper { overflow: hidden; }
  ::slotted([slot="image"]) {
    width: 100%;
    height: auto;
    display: block;
  }

  /* ── Footer (renderizado en Shadow DOM) ── */
  .campaign-footer {
    display: flex;
    align-items: center;
    justify-content: space-around;
    background: var(--campaign-footer-bg);
    padding: 0.5rem 0.75rem;
  }
  .campaign-footer-sep {
    width: 1px;
    height: 2.5rem;
    background: #555;
    flex-shrink: 0;
  }
  .campaign-logo {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.1rem;
    padding: 0 0.5rem;
    animation: fadeInUp 0.4s ease both;
    animation-delay: calc(1.4s + var(--logo-index, 0) * 0.1s);
    transition: transform 0.25s ease, filter 0.25s ease;
    cursor: default;
  }
  .campaign-logo:hover {
    transform: translateY(-6px) scale(1.14);
    filter: brightness(1.4);
  }
  .campaign-logo-big {
    font-size: clamp(1rem, 2.2vw, 1.4rem);
    font-weight: 900;
    color: white;
    letter-spacing: 0.08em;
    line-height: 1;
  }
  .campaign-logo-small {
    font-size: clamp(0.42rem, 1vw, 0.58rem);
    color: #aaaaaa;
    text-align: center;
    white-space: pre-line;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    line-height: 1.3;
  }
</style>

<article class="sign" part="sign">
  <header class="campaign-header" part="header"></header>
  <div class="message-wrapper" part="message">
    <slot name="message">
      <p style="font-size:clamp(1rem,2.6vw,1.35rem);font-weight:700;color:var(--campaign-message-color);text-align:center;line-height:1.3;cursor:default;">
        El respeto no se negocia<br><strong>¡Pará ya de acosar!</strong>
      </p>
    </slot>
  </div>
  <div class="image-wrapper" part="image-wrapper">
    <slot name="image"></slot>
  </div>
  <footer class="campaign-footer" part="footer"></footer>
</article>
`;

class RotuloEnContraDelAcoso extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this.shadowRoot.appendChild(template.content.cloneNode(true));
  }

  connectedCallback() {
    this.#renderHeader();
    this.#renderFooter();
  }

  #renderHeader() {
    const header = this.shadowRoot.querySelector(".campaign-header");

    const line1  = document.createElement("div");
    line1.classList.add("campaign-title-line");

    const excl1 = document.createElement("span");
    excl1.classList.add("campaign-excl", "campaign-excl--purple");
    excl1.textContent = "¡";

    const lasede = document.createElement("span");
    lasede.classList.add("campaign-badge", "campaign-badge--cyan");
    lasede.style.setProperty("--badge-index", 0);
    lasede.append(...animateLetters("LA SEDE", 0));

    line1.append(excl1, lasede);

    const line2 = document.createElement("div");
    line2.classList.add("campaign-title-line");

    const te = document.createElement("span");
    te.classList.add("campaign-badge", "campaign-badge--purple");
    te.style.setProperty("--badge-index", 1);
    te.append(...animateLetters("TE", 1));

    const acompana = document.createElement("span");
    acompana.classList.add("campaign-badge", "campaign-badge--purple");
    acompana.style.setProperty("--badge-index", 2);
    acompana.append(...animateLetters("ACOMPAÑA", 2));

    const excl2 = document.createElement("span");
    excl2.classList.add("campaign-excl", "campaign-excl--cyan", "excl-pulse");
    excl2.textContent = "!";

    line2.append(te, acompana, excl2);
    header.append(line1, line2);
  }

  #renderFooter() {
    const footer = this.shadowRoot.querySelector(".campaign-footer");

    LOGOS.forEach(({ big, small }, i) => {
      if (i > 0) {
        const sep = document.createElement("div");
        sep.classList.add("campaign-footer-sep");
        footer.append(sep);
      }

      const item = document.createElement("div");
      item.classList.add("campaign-logo");
      item.setAttribute("part", `logo logo-${i}`);
      item.style.setProperty("--logo-index", i);

      const bigEl = document.createElement("span");
      bigEl.classList.add("campaign-logo-big");
      bigEl.setAttribute("part", "logo-text");
      bigEl.textContent = big;

      const smallEl = document.createElement("span");
      smallEl.classList.add("campaign-logo-small");
      smallEl.textContent = small;

      item.append(bigEl, smallEl);
      footer.append(item);
    });
  }
}

customElements.define("rotulo-campana", RotuloEnContraDelAcoso);


const createHeader = () => {
  const header = document.createElement("header");
  header.classList.add("campaign-header");

  const line1 = document.createElement("div");
  line1.classList.add("campaign-title-line");

  const excl1 = document.createElement("span");
  excl1.classList.add("campaign-excl", "campaign-excl--purple");
  excl1.textContent = "¡";

  const lasede = document.createElement("span");
  lasede.classList.add("campaign-badge", "campaign-badge--cyan");
  lasede.style.setProperty("--badge-index", 0);
  lasede.append(...animateLetters("LA SEDE", 0));

  line1.append(excl1, lasede);

  const line2 = document.createElement("div");
  line2.classList.add("campaign-title-line");

  const te = document.createElement("span");
  te.classList.add("campaign-badge", "campaign-badge--purple");
  te.style.setProperty("--badge-index", 1);
  te.append(...animateLetters("TE", 1));

  const acompana = document.createElement("span");
  acompana.classList.add("campaign-badge", "campaign-badge--purple");
  acompana.style.setProperty("--badge-index", 2);
  acompana.append(...animateLetters("ACOMPAÑA", 2));

  const excl2 = document.createElement("span");
  excl2.classList.add("campaign-excl", "campaign-excl--cyan", "excl-pulse");
  excl2.textContent = "!";

  line2.append(te, acompana, excl2);
  header.append(line1, line2);
  return header;
};

const createMessage = () => {
  const msg = document.createElement("p");
  msg.classList.add("campaign-message");

  const line1 = document.createTextNode("El respeto no se negocia");
  const br = document.createElement("br");
  const line2 = document.createElement("strong");
  line2.textContent = "¡Pará ya de acosar!";

  msg.append(line1, br, line2);
  return msg;
};

const createPeopleImage = () => {
  const wrapper = document.createElement("div");
  wrapper.classList.add("campaign-img-wrapper");

  const img = document.createElement("img");
  img.src = "./assets/images/cartel.png";
  img.alt = "Estudiantes UCR con gesto de alto al acoso";
  img.loading = "lazy";
  img.decoding = "async";

  wrapper.append(img);
  return wrapper;
};

const createFooter = () => {
  const footer = document.createElement("footer");
  footer.classList.add("campaign-footer");

  const logos = [
    { big: "UCR", small: "LIBRE\nACOSO" },
    { big: "UCR", small: "LIBRE DE\nACOSO SEXUAL" },
    { big: "SG",  small: "SEDE GUANACASTE\nEN CONTRA DEL\nACOSO SEXUAL" },
  ];

  logos.forEach(({ big, small }, i) => {
    if (i > 0) {
      const sep = document.createElement("div");
      sep.classList.add("campaign-footer-sep");
      footer.append(sep);
    }

    const item = document.createElement("div");
    item.classList.add("campaign-logo");
    item.style.setProperty("--logo-index", i);

    const bigEl = document.createElement("span");
    bigEl.classList.add("campaign-logo-big");
    bigEl.textContent = big;

    const smallEl = document.createElement("span");
    smallEl.classList.add("campaign-logo-small");
    smallEl.textContent = small;

    item.append(bigEl, smallEl);
    footer.append(item);
  });

  return footer;
};

export const renderRotuloEnContraDelAcoso = () => {
  const container = document.querySelector(".signs-container");
  if (!container) return;

  const sign = document.createElement("article");
  sign.classList.add("sign", "sign-campaign");

  sign.append(
    createHeader(),
    createMessage(),
    createPeopleImage(),
    createFooter(),
  );

  container.append(sign);
};
