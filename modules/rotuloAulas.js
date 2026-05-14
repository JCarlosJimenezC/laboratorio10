const ROWS = [
  "Aulas 5, 6, 7",
  "Apoyo Informático",
  "Servidores",
  "Laboratorio 1 y 2",
  "Coordinación Informática Empresarial",
];

const template = document.createElement("template");
template.innerHTML = `
<style>
  :host {
    /* ── Variables CSS públicas (customizables desde fuera) ── */
    --sign-bg:          #1b2a4a;
    --sign-text:        #ffffff;
    --sign-accent:      #4fc3f7;
    --sign-divider:     rgba(255, 255, 255, 0.15);
    --sign-footer-bg:   #ffffff;
    --sign-footer-text: #1b2a4a;
    --sign-radius:      0.75rem;
    --sign-font:        "Segoe UI", "Helvetica Neue", Arial, sans-serif;

    display: block;
    max-width: 28rem;
    width: 100%;
  }

  @keyframes rowSlideIn {
    from { opacity: 0; transform: translateX(2.5rem); }
    to   { opacity: 1; transform: translateX(0); }
  }
  @keyframes floatSign {
    0%   { transform: translateY(0px)   rotate(0deg); }
    25%  { transform: translateY(-10px) rotate(0.4deg); }
    50%  { transform: translateY(-4px)  rotate(0deg); }
    75%  { transform: translateY(-12px) rotate(-0.4deg); }
    100% { transform: translateY(0px)   rotate(0deg); }
  }
  @keyframes slideFromLeft {
    from { opacity: 0; transform: translateX(-4rem); }
    to   { opacity: 1; transform: translateX(0); }
  }

  .sign {
    background-color: var(--sign-bg);
    border-radius:    var(--sign-radius);
    box-shadow: 0 0.5rem 2rem rgba(0, 0, 0, 0.45);
    overflow: hidden;
    font-family: var(--sign-font);
    color: var(--sign-text);
    animation:
      slideFromLeft 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94) 0.1s both,
      floatSign 5s ease-in-out 0.9s infinite;
    transition: transform 0.35s ease, box-shadow 0.35s ease;
  }
  .sign:hover {
    transform: translateY(-8px) scale(1.02);
    box-shadow: 0 1.4rem 3.5rem rgba(0, 0, 0, 0.6);
  }

  /* ── Slot "title" (encabezado opcional) ── */
  .title-wrapper {
    padding: 0.6rem 1.25rem 0.5rem;
    border-bottom: 1px solid var(--sign-divider);
    font-size: 0.8rem;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    opacity: 0.7;
  }
  .title-wrapper:not(.has-content) { display: none; }

  ::slotted([slot="title"]) { color: var(--sign-text); }

  /* ── Filas (renderizadas en Shadow DOM) ── */
  .sign-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1.25rem 2rem;
    border-bottom: 1px solid var(--sign-divider);
    cursor: pointer;
    opacity: 0;
    transform: translateX(2.5rem);
    transition: background-color 0.25s, filter 0.25s;
  }
  :host(.is-visible) .sign-row {
    animation: rowSlideIn 0.45s cubic-bezier(0.25, 0.46, 0.45, 0.94) both;
    animation-delay: calc(var(--row-index, 0) * 0.1s);
  }
  .sign-row:last-of-type { border-bottom: none; }
  .sign-row:hover {
    background-color: rgba(255, 255, 255, 0.07);
    transform: scale(1.02);
    filter: brightness(1.15);
  }
  .sign-row:active { transform: scale(0.98); }

  .sign-text {
    font-size: clamp(0.9rem, 2.2vw, 1.15rem);
    font-weight: 500;
    letter-spacing: 0.02em;
  }
  .sign-arrow {
    font-size: clamp(1.1rem, 2.5vw, 1.4rem);
    color: var(--sign-accent);
    flex-shrink: 0;
    margin-left: 0.75rem;
    transition: transform 0.25s;
  }
  .sign-row:hover .sign-arrow { transform: translateX(0.35rem); }

  /* ── Slot "footer" ── */
  .sign-footer {
    position: relative;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 2rem 1.25rem 1.25rem;
    background-color: var(--sign-footer-bg);
    min-height: 4.5rem;
  }
  .sign-footer::before {
    content: "";
    position: absolute;
    top: -1.5rem; left: 0;
    width: 100%; height: 1.5rem;
    background-color: var(--sign-footer-bg);
    border-radius: 50% 50% 0 0 / 100% 100% 0 0;
  }
  .footer-default,
  ::slotted([slot="footer"]) {
    font-size: clamp(1.6rem, 4vw, 2.2rem);
    font-weight: 700;
    color: var(--sign-footer-text);
    letter-spacing: 0.15em;
    text-shadow:
      1px 1px 0 rgba(0, 0, 0, 0.08),
      -1px -1px 0 rgba(0, 0, 0, 0.08);
  }
</style>

<article class="sign" part="sign">
  <div class="title-wrapper" part="header">
    <slot name="title"></slot>
  </div>
  <div class="rows" part="rows"></div>
  <footer class="sign-footer" part="footer">
    <slot name="footer"><span class="footer-default">UCR</span></slot>
  </footer>
</article>
`;

class RotuloAulas extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this.shadowRoot.appendChild(template.content.cloneNode(true));
  }

  connectedCallback() {
    this.#renderRows();
    this.#watchTitleSlot();
    this.#setupObserver();
  }

  #renderRows() {
    const container = this.shadowRoot.querySelector(".rows");
    ROWS.forEach((text, index) => {
      const row = document.createElement("div");
      row.classList.add("sign-row");
      row.setAttribute("part", "row");
      row.style.setProperty("--row-index", index);

      const label = document.createElement("span");
      label.classList.add("sign-text");
      label.setAttribute("part", "row-text");
      label.textContent = text;

      const arrow = document.createElement("span");
      arrow.classList.add("sign-arrow");
      arrow.setAttribute("part", "row-arrow");
      arrow.textContent = "→";

      row.append(label, arrow);
      container.append(row);
    });
  }

  #watchTitleSlot() {
    const slot    = this.shadowRoot.querySelector('slot[name="title"]');
    const wrapper = this.shadowRoot.querySelector(".title-wrapper");
    const update  = () =>
      wrapper.classList.toggle("has-content", slot.assignedElements().length > 0);
    slot.addEventListener("slotchange", update);
    update();
  }

  #setupObserver() {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          this.classList.add("is-visible");
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(this);
  }
}

customElements.define("rotulo-aulas", RotuloAulas);
