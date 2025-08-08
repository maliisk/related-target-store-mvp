// src/target/NotificationAction.jsx
import { useEffect } from "react";

export default function NotificationAction({
  show = false,
  items = [],
  iconUrl = "https://imgvisilabsnet.azureedge.net/banner/uploaded_images/408_1440_20230518132802094.png",
  campName = "Notification Icon",
}) {
  useEffect(() => {
    // Temizlik: eski container'ı kaldır
    const old = document.querySelector("#vl-notification-container");
    if (old) old.remove();

    if (!show) return;

    const mount = document.querySelector("#vl-notification-mount");
    if (!mount) return;

    // Fallback: endDate filtresi
    let list = (items || []).filter(
      (it) => !it.endDate || new Date(it.endDate) >= new Date()
    );

    // Style
    const style = document.createElement("style");
    style.setAttribute("data-vl-style", "notification");
    style.innerHTML = `
      #vl-notification-container{position:relative;user-select:none;z-index:9;font-size:14px;margin-right:1em;color:black}
      #vl-notification{position:relative;display:flex;justify-content:center;align-items:center;height:2.5em;width:2.5em;border-radius:50%;cursor:pointer}
      #vl-notification:after{content:attr(data-count);position:absolute;top:-0.5em;right:-0.5em;width:1.25em;height:1.25em;border-radius:50%;background:#fff;color:#000;display:flex;align-items:center;justify-content:center;font-size:.825em}
      #vl-notification-overlay{width:200vw;height:100vh;position:fixed;transform:translate(-50%,0);z-index:1;display:none;left:50%;top:0}
      #vl-notification-list{position:absolute;width:20em;max-width:80vw;top:calc(100% + 2em);left:50%;line-height:.5em;flex-direction:column;padding:.5em;z-index:10;background:#fff;align-items:center;justify-content:center;box-shadow:0 2px 10px 0 grey;display:flex;transform:scale(0) translateX(-50%);transform-origin:top left;opacity:0;filter:blur(20px);height:auto;transition:all .5s ease-in-out;border:1px solid #fff}
      #vl-arrow{position:absolute;display:inline-block;transform:translateX(-50%) translateY(-100%);left:50%;top:0;height:1.5em;width:1.5em;clip-path:polygon(50% 0%,0% 100%,100% 100%);background:#fff;box-shadow:0 2px 10px 0 grey}
      .vl-notify{animation:vl-bell 3s ease-in-out infinite;transform-origin:center top;width:2em;height:2em}
      #vl-notification-list>.vl-notification-item{padding:.5em;width:100%;line-height:1.25em;font-size:1.1em;text-align:left;text-decoration:none;display:flex;gap:.5em;flex-direction:column;border-bottom:1px solid gray}
      #vl-notification-list>.vl-notification-item:last-child{border-bottom:none}
      #vl-notification-list>.vl-notification-item span{display:flex;align-items:center;gap:5px;width:100%}
      #vl-notification-list>.vl-notification-item span svg{margin-left:5px;color:#ff4d4d}
      @keyframes vl-bell{0%{transform:rotate(35deg)}4.5%{transform:rotate(-30deg)}8.5%{transform:rotate(25deg)}12.5%{transform:rotate(-20deg)}16.5%{transform:rotate(15deg)}20.5%{transform:rotate(-10deg)}25%{transform:rotate(5deg)}33%{transform:rotate(0)}100%{transform:rotate(0)}}
      @media (min-width:767px){#vl-notification-container:hover #vl-notification-list{transform:scale(1) translateX(-50%);opacity:1;filter:blur(0)}}
      @media (max-width:768px){
        #vl-notification-overlay.vl-active{display:block}
        #vl-notification-list.vl-active{transform:scale(1) translateX(-50%);opacity:1;filter:blur(0);width:14em}
        #vl-notification-container{font-size:12px}
        #vl-notification{height:2em;width:2em}
        #vl-notification-list>.vl-notification-item{text-align:center}
      }
    `;
    document.head.appendChild(style);

    // Container
    const container = document.createElement("div");
    container.id = "vl-notification-container";

    // Bell
    const bell = document.createElement("div");
    bell.id = "vl-notification";
    bell.dataset.count = String(list.length);
    bell.innerHTML = `<img class="vl-notify" src="${iconUrl}" alt="notification" width="32" height="32" />`;

    // List + overlay
    const listEl = document.createElement("div");
    listEl.id = "vl-notification-list";
    const arrow = document.createElement("span");
    arrow.id = "vl-arrow";
    listEl.appendChild(arrow);

    const overlay = document.createElement("div");
    overlay.id = "vl-notification-overlay";

    // Items
    list.forEach((item) => {
      const node = item?.url
        ? document.createElement("a")
        : document.createElement("span");
      node.className = "vl-notification-item";
      if (item?.url) node.href = item.url;
      node.dataset.idName = item?.idName || item?.title || "";
      if (item?.endDate instanceof Date) {
        node.innerHTML = `
          <span>${item.title}</span>
          <div class="vl-notify-countdown">
            <div class="vl-days-container"><span class="vl-days"></span> Gün</div>
            <div class="vl-hours-container"><span class="vl-hours"></span> Saat</div>
            <div class="vl-minutes-container"><span class="vl-minutes"></span> Dakika</div>
            <div class="vl-seconds-container"><span class="vl-seconds"></span> Saniye</div>
          </div>`;
      } else {
        node.innerHTML = `<span>${item?.title || ""}</span>`;
      }
      listEl.appendChild(node);

      // Geri sayım
      if (item?.endDate instanceof Date) {
        const tick = () => {
          const now = new Date().getTime();
          const end = item.endDate.getTime();
          const distance = end - now;
          if (distance <= 0) {
            node.remove();
            bell.dataset.count = String(
              Math.max(0, Number(bell.dataset.count || 0) - 1)
            );
            clearInterval(intv);
            return;
          }
          const d = Math.floor(distance / (1000 * 60 * 60 * 24));
          const h = Math.floor(
            (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
          );
          const m = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
          const s = Math.floor((distance % (1000 * 60)) / 1000);
          node.querySelector(".vl-days").innerText = d
            .toString()
            .padStart(2, "0");
          node.querySelector(".vl-hours").innerText = h
            .toString()
            .padStart(2, "0");
          node.querySelector(".vl-minutes").innerText = m
            .toString()
            .padStart(2, "0");
          node.querySelector(".vl-seconds").innerText = s
            .toString()
            .padStart(2, "0");
          if (d === 0)
            node.querySelector(".vl-days-container").style.display = "none";
        };
        const intv = setInterval(tick, 1000);
        tick();
      }
    });

    container.appendChild(bell);
    container.appendChild(listEl);
    container.appendChild(overlay);
    mount.appendChild(container);

    // Toggle
    const toggle = () => {
      listEl.classList.toggle("vl-active");
      overlay.classList.toggle("vl-active");
    };
    bell.addEventListener("click", toggle);
    overlay.addEventListener("click", toggle);

    // cleanup
    return () => {
      bell.removeEventListener("click", toggle);
      overlay.removeEventListener("click", toggle);
      container.remove();
      const s = document.querySelector('style[data-vl-style="notification"]');
      if (s) s.remove();
    };
  }, [show, items, iconUrl, campName]);

  return null; // DOM'a doğrudan inject ediyoruz
}
