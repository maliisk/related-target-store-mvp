import { useEffect, useRef } from "react";

const PopupAction = ({ show, elements = [], onElementClick }) => {
  const timerRef = useRef(null);
  const remainingTimeRef = useRef(null);

  useEffect(() => {
    if (!show) {
      clearInterval(timerRef.current);
      const existing = document.querySelector("#vl-popup-container");
      if (existing) existing.remove();
      const existingStyle = document.querySelector("#vl-popup-style");
      if (existingStyle) existingStyle.remove();
      return;
    }

    if (!document.querySelector("#vl-popup-style")) {
      const style = document.createElement("style");
      style.id = "vl-popup-style";
      style.innerHTML = `
        /* Stil kodlarınız */
        #vl-popup-container {
          font-size: 16px;
          z-index: 10000;
          width: 100%;
          height: 100%;
          position: fixed;
          top: 0; left: 0;
          pointer-events: none;
          background: transparent;
        }
        .vl-popup {
          position: fixed;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 480px;
          background: white;
          border-radius: 16px;
          padding: 24px;
          text-align: center;
          box-shadow: 0 8px 32px rgba(0,0,0,0.2);
          z-index: 10001;
          pointer-events: auto;
        }
        .vl-popup-close {
          position: absolute;
          top: 12px;
          right: 16px;
          font-size: 20px;
          cursor: pointer;
          font-weight: bold;
          color: #333;
          pointer-events: auto;
        }
        .vl-popup-image {
          max-width: 100%;
          border-radius: 12px;
          margin-bottom: 16px;
        }
        .vl-coupon-area {
          display: flex;
          flex-direction: column;
          gap: 8px;
          margin-top: 16px;
          align-items: center;
          pointer-events: auto;
        }
        .vl-btn {
          background: #007bff;
          color: white;
          padding: 10px 20px;
          border-radius: 8px;
          text-decoration: none;
          font-weight: 600;
          transition: background 0.3s;
          cursor: pointer;
          pointer-events: auto;
        }
        .vl-btn:hover {
          background: #0056b3;
        }
        .vl-coupon {
          background: #eee;
          padding: 8px 16px;
          border-radius: 6px;
          font-weight: bold;
          font-size: 16px;
          cursor: pointer;
          pointer-events: auto;
        }
        .vl-counter-area {
          display: flex;
          justify-content: center;
          gap: 12px;
          margin-top: 20px;
          font-size: 14px;
          font-weight: bold;
          pointer-events: auto;
        }
        .vl-counter-area span {
          font-size: 18px;
          color: #d9534f;
        }
      `;
      document.head.appendChild(style);

      const popup = document.createElement("div");
      popup.id = "vl-popup-container";
      popup.innerHTML = `
        <div class="vl-popup">
          <span class="vl-popup-close">&#x2716;</span>
          <img src="https://imgvisilabsnet.azureedge.net/banner/uploaded_images/411_1443_20250803161219309.png" class="vl-popup-image" alt="Kampanya görseli" />
          <div class="vl-coupon-area"></div>
        </div>
      `;
      document.body.appendChild(popup);

      popup.querySelector(".vl-popup-close").addEventListener("click", () => {
        popup.remove();
        style.remove();
        clearInterval(timerRef.current);
      });
    }

    const updateContent = () => {
      const popup = document.querySelector("#vl-popup-container");
      if (!popup) return;
      const couponArea = popup.querySelector(".vl-coupon-area");
      if (!couponArea) return;

      const contentHTML = elements
        .map((el) => {
          switch (el.type) {
            case "button":
              return `<a href="${
                el.url || "https://one2onestore.com/"
              }" class="vl-btn" data-type="button" data-id="${el.id}">${
                el.name || "Buton"
              }</a>`;
            case "coupon":
              return `<div class="vl-coupon" data-type="coupon" data-id="${
                el.id
              }">${el.code || "#"}</div>`;
            case "timer":
              return `<div class="vl-counter-area" data-type="timer" data-id="${el.id}">
                        <div><span class="vl-days">00</span> Gün</div>
                        <div><span class="vl-hours">00</span> Saat</div>
                        <div><span class="vl-minutes">00</span> Dakika</div>
                        <div><span class="vl-seconds">00</span> Saniye</div>
                      </div>`;
            default:
              return "";
          }
        })
        .join("");

      couponArea.innerHTML = contentHTML;

      const elementsDOM = couponArea.querySelectorAll("[data-type]");
      elementsDOM.forEach((el) => {
        el.onclick = (e) => {
          e.stopPropagation();
          const type = el.getAttribute("data-type");
          const id = el.getAttribute("data-id");
          const content = el.innerText;
          const href = el.getAttribute("href") || "";

          const event = new CustomEvent("popupElementSelected", {
            detail: { type, id, content, href },
          });
          window.dispatchEvent(event);

          if (typeof onElementClick === "function") {
            onElementClick({
              type,
              id,
              content,
              href,
            });
          }
        };
      });
    };

    updateContent();

    // Sayaç elemanı varsa, durationSeconds değişmediği sürece
    // remainingTimeRef.current değiştirme (sayacı sıfırlama)
    const timerElement = elements.find((el) => el.type === "timer");

    if (timerElement) {
      if (
        remainingTimeRef.current === null ||
        timerElement.durationSeconds !==
          (remainingTimeRef.currentDurationSeconds || null)
      ) {
        // Sayaç bitiş zamanı sadece durationSeconds değişirse güncellenir
        remainingTimeRef.current =
          new Date().getTime() + (timerElement.durationSeconds || 0) * 1000;
        remainingTimeRef.currentDurationSeconds = timerElement.durationSeconds;
      }

      const updateCountdown = () => {
        const popup = document.querySelector("#vl-popup-container");
        if (!popup) return;

        const distance = remainingTimeRef.current - new Date().getTime();

        if (distance < 0) {
          // Sayaç bitti, sıfırla
          ["days", "hours", "minutes", "seconds"].forEach((cls) => {
            const el = popup.querySelector(`.vl-${cls}`);
            if (el) el.innerText = "00";
          });
          clearInterval(timerRef.current);
          return;
        }

        const days = String(
          Math.floor(distance / (1000 * 60 * 60 * 24))
        ).padStart(2, "0");
        const hours = String(
          Math.floor((distance / (1000 * 60 * 60)) % 24)
        ).padStart(2, "0");
        const minutes = String(
          Math.floor((distance / (1000 * 60)) % 60)
        ).padStart(2, "0");
        const seconds = String(Math.floor((distance / 1000) % 60)).padStart(
          2,
          "0"
        );

        const daysSpan = popup.querySelector(".vl-days");
        const hoursSpan = popup.querySelector(".vl-hours");
        const minutesSpan = popup.querySelector(".vl-minutes");
        const secondsSpan = popup.querySelector(".vl-seconds");

        if (daysSpan) daysSpan.innerText = days;
        if (hoursSpan) hoursSpan.innerText = hours;
        if (minutesSpan) minutesSpan.innerText = minutes;
        if (secondsSpan) secondsSpan.innerText = seconds;
      };

      updateCountdown();
      clearInterval(timerRef.current);
      timerRef.current = setInterval(updateCountdown, 1000);
    }

    return () => {
      clearInterval(timerRef.current);
      const popup = document.querySelector("#vl-popup-container");
      if (popup) popup.remove();
      const style = document.querySelector("#vl-popup-style");
      if (style) style.remove();
    };
  }, [show, elements, onElementClick]);

  return null;
};

export default PopupAction;
