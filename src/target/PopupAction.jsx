import { useEffect, useRef } from "react";

const PopupAction = ({
  show,
  elements = [],
  onElementClick,
  currentTarget, // <-- YENİ: parent'tan selectedTarget gönder
}) => {
  const timerRef = useRef(null);
  const deadlineRef = useRef(null);
  const lastDurationRef = useRef(null);

  // 🔒 Başka target seçilirse popup'ı kapat
  useEffect(() => {
    if (currentTarget && currentTarget !== "popup") {
      cleanup();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentTarget]);

  const popupImage =
    typeof window !== "undefined" && window.innerWidth > 768
      ? "https://imgvisilabsnet.azureedge.net/banner/uploaded_images/411_1443_20250803161219309.png"
      : "https://imgvisilabsnet.azureedge.net/banner/uploaded_images/411_1443_20250803161401590.png";

  useEffect(() => {
    if (!show) {
      cleanup();
      return;
    }

    // ---- STYLE (center-wrap içi overlay) ----
    if (!document.querySelector("#vl-popup-style")) {
      const style = document.createElement("style");
      style.id = "vl-popup-style";
      style.innerHTML = `
    #vl-popup-container{ position:fixed; inset:0; z-index:10000; pointer-events:auto; }
    #vl-popup-container.inside-center{ position:absolute; inset:0; }

    #vl-popup-container .vl-popup-overlay{
      position:absolute; inset:0; background:#000; opacity:.6; z-index:10000;
    }

    /* ▼ Daha kompakt popup */
    #vl-popup-container .vl-popup{
      position:fixed; left:50%; top:50%; transform:translate(-50%,-50%);
      z-index:10002;
      width:420px;              /* 600px → 420px */
      max-width:90%;            /* taşmayı önle */
      background:#fff;
      border-radius:14px;
      overflow:hidden;
      box-shadow:0 14px 48px rgba(0,0,0,.32);
    }

    #vl-popup-container .vl-popup-close{
      position:absolute; right:10px; top:10px; width:32px; height:32px;
      display:grid; place-items:center; border-radius:9999px; background:#fff;
      color:#111; font-weight:700; cursor:pointer; box-shadow:0 6px 16px rgba(0,0,0,.15);
    }

    #vl-popup-container .vl-popup-img{
      width:100%; height:auto; display:block; margin-bottom:14px; /* 20px → 14px */
    }

    #vl-popup-container .vl-body{
      padding:18px 16px 20px;   /* 28/24/30 → 18/16/20 */
      display:flex; flex-direction:column; gap:12px;
      align-items:center; text-align:center;
    }

    .vl-btn{
      background:#02007f; color:#fff; font-weight:700;
      padding:10px 16px;          /* 12x22 → 10x16 */
      border-radius:10px;         /* 12px → 10px */
      font-size:14px; line-height:1.2;
      text-decoration:none; cursor:pointer; display:inline-block; margin-bottom:12px;
    }

    .vl-coupon{
      border:2px dashed #000; padding:8px 14px; border-radius:10px; /* küçültüldü */
      font-weight:700; user-select:all; cursor:pointer; background:#fff; line-height:1.2; font-size:14px;
    }

    .vl-counter{
      margin-top:12px; display:flex; gap:12px; align-items:center; justify-content:center;
      background:#02007f; color:#fff; padding:4px 10px; border-radius:8px;
      font-weight:700; white-space:nowrap; font-size:14px;
    }

    .vl-counter div{ display:flex; align-items:center; gap:6px; }

    @media (max-width:768px){
      #vl-popup-container .vl-popup{ width:300px; } /* 350px → 300px */
    }
  `;
      document.head.appendChild(style);
    }

    // ---- CONTAINER: mümkünse #center-wrap içine mount et ----
    const center = document.getElementById("center-wrap");
    const containerParent = center || document.body;

    let container = document.querySelector("#vl-popup-container");
    if (!container) {
      container = document.createElement("div");
      container.id = "vl-popup-container";
      if (center) container.classList.add("inside-center");
      container.innerHTML = `
        <div class="vl-popup-overlay"></div>
        <div class="vl-popup">
          <span class="vl-popup-close">✕</span>
          <img class="vl-popup-img" alt="popup" />
          <div class="vl-body"><div class="vl-dynamic"></div></div>
        </div>
      `;
      containerParent.appendChild(container);

      // Kapatma (overlay + X + ESC)
      container
        .querySelector(".vl-popup-overlay")
        ?.addEventListener("click", cleanup);
      container
        .querySelector(".vl-popup-close")
        ?.addEventListener("click", cleanup);
      const esc = (e) => {
        if (e.key === "Escape") cleanup();
      };
      window.addEventListener("keydown", esc);
      container.__esc = esc;
    }

    // Görsel
    const imgEl = container.querySelector(".vl-popup-img");
    if (imgEl) imgEl.src = popupImage;

    // Dinamik içerik
    renderDynamic(elements);

    // Sayaç
    const t = elements.find((el) => el.type === "timer");
    if (t) startOrResumeTimer(t.durationSeconds);

    return () => {
      clearInterval(timerRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [show, JSON.stringify(elements)]);

  const renderDynamic = (els) => {
    const root = document.querySelector("#vl-popup-container .vl-dynamic");
    if (!root) return;

    root.innerHTML = els
      .map((el) => {
        if (el.type === "button") {
          const url = el.url || "https://one2onestore.com/";
          const name = el.name || "Buton";
          return `<a href="${url}" class="vl-btn" data-type="button" data-id="${el.id}">${name}</a>`;
        }
        if (el.type === "coupon") {
          return `<div class="vl-coupon" data-type="coupon" data-id="${
            el.id
          }">${el.code || "#"}</div>`;
        }
        if (el.type === "timer") {
          return `<div class="vl-counter" data-type="timer" data-id="${el.id}">
                  <span class="vl-days">00 Gün</span>
                  <span class="vl-hours">00 Saat</span>
                  <span class="vl-minutes">00 Dakika</span>
                  <span class="vl-seconds">00 Saniye</span>
                </div>`;
        }
        return "";
      })
      .join("");

    // Click eventleri
    root.querySelectorAll("[data-type]").forEach((node) => {
      node.addEventListener("click", (e) => {
        e.stopPropagation();
        const type = node.getAttribute("data-type");
        const id = node.getAttribute("data-id");
        const content = node.textContent || "";
        const href = node.getAttribute("href") || "";

        if (typeof onElementClick === "function")
          onElementClick({ type, id, content, href });
        window.dispatchEvent(
          new CustomEvent("popupElementSelected", {
            detail: { type, id, content, href },
          })
        );
      });
    });
  };

  const startOrResumeTimer = (durationSeconds = 0) => {
    if (lastDurationRef.current !== durationSeconds || !deadlineRef.current) {
      lastDurationRef.current = durationSeconds;
      deadlineRef.current = Date.now() + durationSeconds * 1000;
    }

    const tick = () => {
      const distance = Math.max(0, deadlineRef.current - Date.now());
      const d = Math.floor(distance / (1000 * 60 * 60 * 24));
      const h = Math.floor((distance / (1000 * 60 * 60)) % 24);
      const m = Math.floor((distance / (1000 * 60)) % 60);
      const s = Math.floor((distance / 1000) % 60);

      const set = (cls, val, suf) => {
        const el = document.querySelector(`#vl-popup-container .${cls}`);
        if (el) el.textContent = `${String(val).padStart(2, "0")} ${suf}`;
      };
      set("vl-days", d, "Gün");
      set("vl-hours", h, "Saat");
      set("vl-minutes", m, "Dakika");
      set("vl-seconds", s, "Saniye");

      if (distance <= 0) clearInterval(timerRef.current);
    };

    clearInterval(timerRef.current);
    tick();
    timerRef.current = setInterval(tick, 1000);
  };

  const cleanup = () => {
    clearInterval(timerRef.current);
    const c = document.querySelector("#vl-popup-container");
    if (c) {
      if (c.__esc) window.removeEventListener("keydown", c.__esc);
      c.remove();
    }
    const s = document.querySelector("#vl-popup-style");
    if (s) s.remove();
  };

  return null;
};

export default PopupAction;
