import { useEffect } from "react";

const BannerAction = ({ elements = [], onElementClick }) => {
  useEffect(() => {
    if (document.querySelector("#vl-header-banner-countdown")) return;

    const style = document.createElement("style");
    style.innerHTML = `
      @import url('https://fonts.googleapis.com/css2?family=Roboto+Mono&family=Roboto&display=swap');

      #vl-header-banner-countdown {
        width: 100%;
        position: relative;
        background-color: #D9D9D9;
        font-family: 'Roboto', sans-serif;
        user-select: none;
        padding: 10px 0;
        display: flex;
        align-items: center;
        justify-content: space-between;
      }

      #vl-header-banner-countdown img.vl-banner-image {
        max-height: 60px;
        object-fit: contain;
        margin-left: 10px;
      }

      #vl-header-banner-countdown .vl-banner-content {
        display: flex;
        gap: 1em;
        align-items: center;
        flex-wrap: wrap;
        justify-content: center;
        margin-left: 20px;
        flex-grow: 1;
      }

      .vl-coupon-code {
        font-size: 1.2em;
        border: dashed 2px #000;
        padding: 0.3em 1em;
        border-radius: 15px;
        background-color: white;
        cursor: pointer;
        font-weight: bold;
      }

      .vl-btn {
        font-size: 1.1em;
        background-color: #02007f;
        padding: 0.4em 1em;
        color: #fff;
        border-radius: 15px;
        text-decoration: none;
        font-weight: bold;
        cursor: pointer;
        border: none;
      }
      .vl-btn:hover {
        background-color: #00005a;
      }

      .vl-banner-countdown {
        display: flex;
        gap: 15px;
        font-size: 1.3em;
        font-weight: bold;
        color: #000;
        margin-right: 10px;
        user-select: none;
      }

      @media only screen and (max-width: 768px) {
        #vl-header-banner-countdown {
          flex-direction: column;
          align-items: flex-start;
          padding: 10px;
          gap: 10px;
        }
        #vl-header-banner-countdown img.vl-banner-image {
          margin-left: 0;
          max-height: 40px;
        }
        .vl-banner-countdown {
          font-size: 1em;
          gap: 8px;
          margin-right: 0;
        }
        .vl-coupon-code,
        .vl-btn {
          font-size: 1em;
          padding: 0.4em 0.8em;
        }
      }
    `;
    document.head.appendChild(style);

    const hb = document.createElement("div");
    hb.id = "vl-header-banner-countdown";
    document.querySelector("header")?.prepend(hb);

    const bannerImgSrc =
      window.innerWidth > 768
        ? "https://imgvisilabsnet.azureedge.net/banner/uploaded_images/411_1443_20250803171558107.png"
        : "https://imgvisilabsnet.azureedge.net/banner/uploaded_images/411_1443_20250803171643221.png";

    const contentArea = document.createElement("div");
    contentArea.className = "vl-banner-content";

    const bannerImg = document.createElement("img");
    bannerImg.className = "vl-banner-image";
    bannerImg.src = bannerImgSrc;
    bannerImg.alt = "banner";

    hb.appendChild(bannerImg);
    hb.appendChild(contentArea);

    // Sayaç tipi bannerTimer olarak değiştirildi
    const timerElement = elements.find((el) => el.type === "bannerTimer");
    let countdownArea = null;
    if (timerElement) {
      countdownArea = document.createElement("div");
      countdownArea.className = "vl-banner-countdown";

      const createTimeUnit = (className, label) => {
        const div = document.createElement("div");
        div.innerHTML = `<span class="${className}">00</span> ${label}`;
        return div;
      };

      countdownArea.appendChild(createTimeUnit("vl-days", "Gün"));
      countdownArea.appendChild(createTimeUnit("vl-hours", "Saat"));
      countdownArea.appendChild(createTimeUnit("vl-minutes", "Dakika"));
      countdownArea.appendChild(createTimeUnit("vl-seconds", "Saniye"));

      hb.appendChild(countdownArea);
    }

    contentArea.innerHTML = "";

    elements.forEach((el) => {
      if (el.type === "button" || el.type === "bannerButton") {
        const a = document.createElement("a");
        a.className = "vl-btn";
        a.href = el.url || "#";
        a.target = "_blank";
        a.innerText = el.name || "Buton";
        a.onclick = (e) => {
          e.stopPropagation();
          if (typeof onElementClick === "function") onElementClick(el);
        };
        contentArea.appendChild(a);
      } else if (el.type === "coupon" || el.type === "bannerCoupon") {
        const div = document.createElement("div");
        div.className = "vl-coupon-code";
        div.innerText = el.code || "AXBTCHK";
        div.onclick = (e) => {
          e.stopPropagation();
          if (typeof onElementClick === "function") onElementClick(el);
        };
        contentArea.appendChild(div);
      }
    });

    let timer;

    // Geri sayım bitiş zamanı sadece bir kere hesaplanıyor:
    const countDownDate = timerElement
      ? new Date().getTime() + (timerElement.durationSeconds || 0) * 1000
      : null;

    const updateCountdown = () => {
      if (!timerElement || !countdownArea || !countDownDate) return;

      const now = new Date().getTime();
      const distance = countDownDate - now;

      if (distance <= 0) {
        countdownArea.querySelector(".vl-days").innerText = "00";
        countdownArea.querySelector(".vl-hours").innerText = "00";
        countdownArea.querySelector(".vl-minutes").innerText = "00";
        countdownArea.querySelector(".vl-seconds").innerText = "00";
        clearInterval(timer);
        return;
      }

      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
      );
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      countdownArea.querySelector(".vl-days").innerText =
        days < 10 ? "0" + days : days;
      countdownArea.querySelector(".vl-hours").innerText =
        hours < 10 ? "0" + hours : hours;
      countdownArea.querySelector(".vl-minutes").innerText =
        minutes < 10 ? "0" + minutes : minutes;
      countdownArea.querySelector(".vl-seconds").innerText =
        seconds < 10 ? "0" + seconds : seconds;
    };

    timer = setInterval(updateCountdown, 1000);

    return () => {
      clearInterval(timer);
      hb.remove();
      style.remove();
    };
  }, [elements, onElementClick]);

  return null;
};

export default BannerAction;
