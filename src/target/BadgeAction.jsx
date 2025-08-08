import { useEffect } from "react";

export default function BadgeAction({ show, badgeText, selectedProductId }) {
  useEffect(() => {
    // Mevcut tüm badge'leri temizle
    const existingBadges = document.querySelectorAll(".vl-inFormalBadge");
    existingBadges.forEach((b) => b.remove());

    if (!show || !badgeText || !selectedProductId) return;

    // Seçilen ürün elementini bul
    const productEl = document.querySelector(
      `[data-product-id="${selectedProductId}"]`
    );

    if (productEl) {
      const imageWrapper = productEl.querySelector(".productImage");
      if (imageWrapper && !imageWrapper.querySelector(".vl-inFormalBadge")) {
        const badge = document.createElement("div");
        badge.className = "vl-inFormalBadge";
        badge.textContent = badgeText;

        imageWrapper.style.position = "relative";
        Object.assign(badge.style, {
          position: "absolute",
          top: "38px",
          left: "1px",
          color: "#fff",
          backgroundColor: "rgb(201, 176, 124)",
          padding: "5px 9px",
          fontSize: "12px",
          borderRadius: "4px",
          zIndex: "10",
          fontWeight: "600",
        });

        imageWrapper.appendChild(badge);
      }
    }
  }, [show, badgeText, selectedProductId]);

  return null;
}
