// src/target/BannerAction.jsx
import { useEffect } from "react";

/**
 * Sabit sol/sağ sidebar genişlikleri (px)
 * TargetMenu: 450px, DocumentSidebar: 420px varsayımıyla ayarlı.
 * Projendeki gerçek genişliklere göre bunları güncelleyebilirsin.
 */
const LEFT_SIDEBAR = 450;
const RIGHT_SIDEBAR = 420;

const BannerAction = ({ elements = [], onElementClick }) => {
  useEffect(() => {
    // Eski örnek kalmasın
    const old = document.getElementById("vl-header-banner-countdown");
    if (old) old.remove();

    // Stiller
    const style = document.createElement("style");
    style.innerHTML = `
      @import url('https://fonts.googleapis.com/css2?family=Roboto+Mono&family=Roboto:wght@400;700&display=swap');

      :root {
        --vl-left-sidebar: ${LEFT_SIDEBAR}px;
        --vl-right-sidebar: ${RIGHT_SIDEBAR}px;
      }

      /* Banner'ı header'ın EN ÜSTÜNE ve diğer her şeyin üstüne sabitle */
      #vl-header-banner-countdown {
        position: sticky;
        top: 0;
        z-index: 10050; /* header'dan ve sidebardan yüksek */
        width: 100%;
        background: transparent;
        font-family: 'Roboto', sans-serif;
        user-select: none;
      }

      /* İç kısım: iki sidebar arasına oturt */
      #vl-header-banner-countdown .vl-banner-inner {
        
        background: #D9D9D9;            
        border-radius: 10px;
        padding: 10px 14px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        box-shadow: inset 0 0 0 1px rgba(0,0,0,0.06);
      }

      /* İçerik bölümü (buton/kupon v.s.) */
      #vl-header-banner-countdown .vl-banner-content {
        display: flex;
        gap: 10px;
        flex-wrap: wrap;
        align-items: center;
        justify-content: center;
        flex: 1;
      }

      #vl-header-banner-countdown img.vl-banner-image {
        max-height: 48px;
        object-fit: contain;
      }

      .vl-coupon-code {
        font-size: 14px;
        border: 2px dashed #111827;
        padding: 6px 12px;
        border-radius: 12px;
        background: #fff;
        cursor: pointer;
        font-weight: 700;
        letter-spacing: .2px;
      }

      .vl-btn {
        font-size: 14px;
        background: #1f4fff;
        padding: 8px 14px;
        color: #fff;
        border-radius: 12px;
        text-decoration: none;
        font-weight: 700;
        cursor: pointer;
        border: none;
      }
      .vl-btn:hover { filter: brightness(0.95); }

      .vl-banner-countdown {
        display: flex;
        gap: 12px;
        font-size: 15px;
        font-weight: 700;
        color: #111827;
        white-space: nowrap;
      }

      /* Küçük ekranlarda sidebars yoksa tam genişlik kullan */
      @media (max-width: 1024px) {
        #vl-header-banner-countdown .vl-banner-inner {
          margin-left: 0;
          margin-right: 0;
          border-radius: 0;
        }
      }
    `;
    document.head.appendChild(style);

    // Banner kökü: HEADER'ın en üstüne ekle
    const bannerRoot = document.createElement("div");
    bannerRoot.id = "vl-header-banner-countdown";
    const headerEl = document.querySelector("header");
    if (headerEl) {
      headerEl.prepend(bannerRoot); // NAVBAR'IN ÜSTÜNE
    } else {
      document.body.prepend(bannerRoot); // emniyet
    }

    // İç kap: iki sidebar arasında hizalama
    const inner = document.createElement("div");
    inner.className = "vl-banner-inner";
    bannerRoot.appendChild(inner);

    // (opsiyonel) küçük logo/görsel
    const bannerImg = document.createElement("img");
    bannerImg.className = "vl-banner-image";
    bannerImg.alt = "banner";
    bannerImg.src =
      window.innerWidth > 768
        ? "https://imgvisilabsnet.azureedge.net/banner/uploaded_images/411_1443_20250803171558107.png"
        : "https://imgvisilabsnet.azureedge.net/banner/uploaded_images/411_1443_20250803171643221.png";
    inner.appendChild(bannerImg);

    // İçerik alanı
    const contentArea = document.createElement("div");
    contentArea.className = "vl-banner-content";
    inner.appendChild(contentArea);

    // Sayaç (bannerTimer)
    const timerElement = elements.find((el) => el.type === "bannerTimer");
    let countdownArea = null;

    if (timerElement) {
      countdownArea = document.createElement("div");
      countdownArea.className = "vl-banner-countdown";

      const createUnit = (cls, label) => {
        const spanWrap = document.createElement("div");
        const v = document.createElement("span");
        v.className = cls;
        v.textContent = "00";
        spanWrap.appendChild(v);
        spanWrap.append(` ${label}`);
        return spanWrap;
      };

      countdownArea.appendChild(createUnit("vl-days", "Gün"));
      countdownArea.appendChild(createUnit("vl-hours", "Saat"));
      countdownArea.appendChild(createUnit("vl-minutes", "Dakika"));
      countdownArea.appendChild(createUnit("vl-seconds", "Saniye"));

      inner.appendChild(countdownArea);
    }

    // Buton/Kupon yerleştir
    elements.forEach((el) => {
      if (el.type === "button" || el.type === "bannerButton") {
        const a = document.createElement("a");
        a.className = "vl-btn";
        a.href = el.url || "#";
        a.target = "_blank";
        a.rel = "noreferrer";
        a.textContent = el.name || "Buton";
        a.onclick = (e) => {
          e.stopPropagation();
          if (typeof onElementClick === "function") onElementClick(el);
        };
        contentArea.appendChild(a);
      }
      if (el.type === "coupon" || el.type === "bannerCoupon") {
        const c = document.createElement("div");
        c.className = "vl-coupon-code";
        c.textContent = el.code || "KUPON";
        c.onclick = (e) => {
          e.stopPropagation();
          if (typeof onElementClick === "function") onElementClick(el);
        };
        contentArea.appendChild(c);
      }
    });

    // Sayaç tick
    let timer;
    if (timerElement) {
      const endAt =
        new Date().getTime() +
        (Number(timerElement.durationSeconds) || 0) * 1000;

      const pad = (n) => (n < 10 ? `0${n}` : String(n));

      const tick = () => {
        const now = Date.now();
        let diff = endAt - now;
        if (diff <= 0) diff = 0;

        const d = Math.floor(diff / (1000 * 60 * 60 * 24));
        const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const s = Math.floor((diff % (1000 * 60)) / 1000);

        if (countdownArea) {
          const set = (sel, val) => {
            const el = countdownArea.querySelector(sel);
            if (el) el.textContent = pad(val);
          };
          set(".vl-days", d);
          set(".vl-hours", h);
          set(".vl-minutes", m);
          set(".vl-seconds", s);
        }

        if (diff === 0) {
          clearInterval(timer);
        }
      };

      tick();
      timer = setInterval(tick, 1000);
    }

    // Temizlik
    return () => {
      if (timer) clearInterval(timer);
      style.remove();
      bannerRoot.remove();
    };
  }, [elements, onElementClick]);

  return null;
};

export default BannerAction;
