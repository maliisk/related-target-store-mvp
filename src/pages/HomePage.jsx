import React, { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import MainSlider from "../components/MainSlider";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

import TargetMenu from "../components/TargetMenu";
import DocumentSidebar from "../components/DocumentSidebar";
import PopupAction from "../target/PopupAction";
import BannerAction from "../target/BannerAction";
import NotificationAction from "../target/NotificationAction";

/* SABİT PANEL GENİŞLİKLERİ */
const LEFT_W = 450; // sol sidebar
const RIGHT_W = 360; // sağ sidebar

/* ---------------- Ear (kulakçık) ---------------- */
const EarComponent = ({ elements }) => {
  const [isOpen, setIsOpen] = useState(false);
  const sideTextEl = elements.find((el) => el.type === "earSideText");
  const coupons = elements.filter((el) => el.type === "earCoupon");

  const copyToClipboard = (code) => {
    if (code) navigator.clipboard?.writeText(code);
  };

  return (
    <div
      id="vl-ear-container"
      style={{
        position: "fixed",
        right: RIGHT_W,
        top: "25%",
        width: isOpen ? 340 : 40,
        height: 230,
        backgroundColor: isOpen ? "#dedfda" : "#0254cd",
        borderRadius: isOpen ? "6px 0 0 6px" : 6,
        boxShadow: "0 6px 18px rgba(0,0,0,.15)",
        display: "flex",
        overflow: "hidden",
        transition: "width .25s ease,right .25s ease",
        zIndex: 10000,
      }}
    >
      {/* Şerit */}
      <div
        onClick={() => setIsOpen((v) => !v)}
        style={{
          width: 40,
          background: "#0254cd",
          color: "#fff",
          writingMode: "vertical-lr",
          transform: isOpen ? "rotate(0deg)" : "rotate(180deg)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontWeight: 700,
          cursor: "pointer",
          userSelect: "none",
          letterSpacing: ".2px",
        }}
        title={sideTextEl?.text || "Ali Sana Özel"}
      >
        {sideTextEl?.text || "Ali Sana Özel"}
      </div>

      {/* İç panel */}
      {isOpen && (
        <div
          style={{
            flex: 1,
            padding: "10px 14px",
            background: "#dedfda",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            alignItems: "center",
            textAlign: "center",
          }}
        >
          {coupons[0] && (
            <>
              <div
                style={{
                  color: "#0254cd",
                  fontWeight: 700,
                  marginBottom: 6,
                  textAlign: "center",
                }}
              >
                {coupons[0].title || "Customizable Title Text 1"}
              </div>
              <div
                style={{
                  color: "#0254cd",
                  fontSize: 12,
                  marginBottom: 12,
                  textAlign: "center",
                }}
              >
                {coupons[0].description || "Customizable Description text 1"}
              </div>
            </>
          )}

          <div
            onClick={() => copyToClipboard(coupons[0]?.couponCode)}
            style={{
              border: "3px dashed #0254cd",
              color: "#0254cd",
              padding: "6px 16px",
              borderRadius: 6,
              margin: "0 auto 12px",
              background: "#e9effd",
              fontWeight: 700,
              cursor: "pointer",
              width: "fit-content",
              userSelect: "all",
            }}
          >
            {coupons[0]?.couponCode || "Customizable1"}
          </div>

          <button
            onClick={() => copyToClipboard(coupons[0]?.couponCode)}
            style={{
              display: "block",
              margin: "0 auto",
              background: "#0254cd",
              color: "#fff",
              border: "none",
              borderRadius: 6,
              padding: "8px 18px",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            KOPYALA
          </button>

          <div
            onClick={() => setIsOpen(false)}
            style={{
              textAlign: "right",
              marginTop: 10,
              cursor: "pointer",
              color: "#0254cd",
              alignSelf: "stretch",
            }}
          >
            Kapat
          </div>
        </div>
      )}
    </div>
  );
};

/* ---------------- ANA SAYFA ---------------- */
export default function HomePage() {
  const [selectedTarget, setSelectedTarget] = useState(null);

  const [popupElements, setPopupElements] = useState([]);
  const [earElements, setEarElements] = useState([]);
  const [notificationItems, setNotificationItems] = useState([]);
  const [badgeElements, setBadgeElements] = useState([]);

  const handleTargetChange = (target, elements) => {
    setSelectedTarget(target);
    if (target === "ear") setEarElements(elements);
    else if (target === "notification") setNotificationItems(elements);
    else if (target === "badge") setBadgeElements(elements);
    else setPopupElements(elements);
  };

  const handleUpdateElement = (index, updatedData) => {
    const patch = (arr, set) => {
      const u = [...arr];
      u[index] = { ...u[index], ...updatedData };
      set(u);
    };
    if (selectedTarget === "ear") return patch(earElements, setEarElements);
    if (selectedTarget === "notification")
      return patch(notificationItems, setNotificationItems);
    if (selectedTarget === "badge")
      return patch(badgeElements, setBadgeElements);
    return patch(popupElements, setPopupElements);
  };

  const handleRemoveElement = (index) => {
    const drop = (arr, set) => {
      const u = [...arr];
      u.splice(index, 1);
      set(u);
    };
    if (selectedTarget === "ear")
      return drop(earElements, setEarElements, index);
    if (selectedTarget === "notification")
      return drop(notificationItems, setNotificationItems, index);
    if (selectedTarget === "badge")
      return drop(badgeElements, setBadgeElements, index);
    return drop(popupElements, setPopupElements, index);
  };

  /* ÜRÜNLER (demo) */
  const products = [
    {
      id: 1,
      name: "Macbook Pro",
      price: "₺49.999",
      img: "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mbp14-spacegray-select-202310?wid=640&hei=640&fmt=jpeg&qlt=90&.v=1696964122967",
      description: "Güçlü performans, ince tasarım.",
      rating: 4.6,
    },
    {
      id: 2,
      name: "iPhone 13",
      price: "₺34.999",
      img: "https://cdn.dsmcdn.com/ty1592/prod/QC/20241024/22/0c7a9b5d-d211-3f52-a779-9a17ba66903c/1_org_zoom.jpg",
      description: "Kaliteli kamera, hızlı işlemci.",
      rating: 4.3,
    },
    {
      id: 3,
      name: "iPad 10.9",
      price: "₺22.999",
      img: "https://productimages.hepsiburada.net/s/337/375-375/110000294957844.jpg",
      description: "Büyük ekran, günlük kullanım.",
      rating: 4.1,
    },
    {
      id: 4,
      name: "Apple Watch",
      price: "₺14.999",
      img: "https://cdn.vatanbilgisayar.com/Upload/PRODUCT/apple/thumb/141215-1_large.jpg",
      description: "Sağlık, spor  & bildirim takibi.",
      rating: 4.4,
    },
    {
      id: 5,
      name: "iMac",
      price: "₺59.999",
      img: "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/imac-24-og-202310?wid=1200&hei=630&fmt=jpeg&qlt=95&.v=1697311605684",
      description: "Tasarım + performans harikası.",
      rating: 4.7,
    },
    {
      id: 6,
      name: "AirPods Pro",
      price: "₺7.999",
      img: "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/MQD83?wid=600&hei=600&fmt=jpeg&qlt=95&.v=1660803972361",
      description: "ANC ve yüksek kalite.",
      rating: 4.2,
    },
    {
      id: 7,
      name: "Mac Mini",
      price: "₺32.499",
      img: "https://amso.eu/hpeciai/cad089a6135c85fe5036489ae544bd4f/eng_pl_Apple-Mac-Mini-7-1-A1347-i5-4278U-2x2-6GHz-8GB-480GB-SSD-WiFi-HDMI-OSX-254222_1.jpg",
      description: "Kompakt masaüstü.",
      rating: 4.0,
    },
    {
      id: 8,
      name: "Apple TV",
      price: "₺9.499",
      img: "https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/apple-tv-og-202210?wid=1200&hei=630&fmt=jpeg&qlt=90&.v=1664384900290",
      description: "Akıllı TV deneyimi.",
      rating: 3.9,
    },
    {
      id: 9,
      name: "iPhone 15 Pro",
      price: "₺64.999",
      img: "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/iphone-15-pro-model-unselect-gallery-1-202309?wid=5120&hei=2880&fmt=jpeg&qlt=90&.v=1692829091143",
      description: "Üst düzey telefon.",
      rating: 4.8,
    },
    {
      id: 10,
      name: "Magic Keyboard",
      price: "₺3.999",
      img: "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/MK2A3?wid=2000&hei=2000&fmt=jpeg&qlt=90&.v=1623174668000",
      description: "Konforlu yazım.",
      rating: 4.1,
    },
  ];

  const groupedProducts = [];
  for (let i = 0; i < products.length; i += 5)
    groupedProducts.push(products.slice(i, i + 5));

  const showButton = popupElements.some((el) => el.type === "button");
  const showCoupon = popupElements.some((el) => el.type === "coupon");
  const showCountdown = popupElements.some((el) => el.type === "timer");
  const bannerElements = popupElements.filter((el) =>
    el.type.startsWith("banner")
  );

  /* Orta alan: iki sidebar arasında */
  const CENTER_WIDTH = `calc(100vw - ${LEFT_W + RIGHT_W}px)`; // <-- düzeltildi
  const centerWrapStyle = {
    width: CENTER_WIDTH,
    margin: "0 auto",
    overflowX: "hidden",
    position: "relative",
    isolation: "isolate", // stacking context
    zIndex: 1,
  };

  // Badge
  const getBadgeForProduct = (pid) => {
    if (!Array.isArray(badgeElements) || badgeElements.length === 0)
      return null;

    const isAll = (el) =>
      el.applyToAll === true ||
      el.scope === "all" ||
      el.productId === "ALL" ||
      el.product_id === "ALL" ||
      el.targetId === "ALL" ||
      el.target_id === "ALL" ||
      el.pid === -1;

    const globalBadge = badgeElements.find(isAll);

    const specificBadge = badgeElements.find((el) => {
      const linked =
        el.productId ??
        el.product_id ??
        el.targetId ??
        el.target_id ??
        el.pid ??
        el?.product?.id ??
        el?.product?.productId;
      return linked === pid;
    });

    return specificBadge || globalBadge || null;
  };

  const getBadgePos = (pos = "top-left") => {
    const base = { position: "absolute" };
    switch (pos) {
      case "top-right":
        return { ...base, top: 8, right: 8 };
      case "bottom-left":
        return { ...base, bottom: 8, left: 8 };
      case "bottom-right":
        return { ...base, bottom: 8, right: 8 };
      default:
        return { ...base, top: 8, left: 8 };
    }
  };

  const HERO_HEIGHT = "clamp(260px, 36vw, 520px)";

  return (
    <>
      {/* Swiper yükseklik override */}
      <style>{`
        .home-hero .swiper,
        .home-hero .swiper-wrapper,
        .home-hero .swiper-slide {
          height: 100% !important;
        }
      `}</style>

      <div id="center-wrap" style={centerWrapStyle}>
        {/* BANNER: Header'ın ÜSTÜNDE */}
        {selectedTarget === "banner" && (
          <BannerAction elements={bannerElements} onElementClick={() => {}} />
        )}

        <Header />

        <main className="py-10 px-6 space-y-14 bg-gradient-to-b from-[#eef3fb] via-[#e9eef8] to-[#e3e9f3]">
          {/* Slider */}
          <section
            className="home-hero"
            style={{
              position: "relative",
              height: HERO_HEIGHT,
              overflow: "hidden",
              marginBottom: 48,
              borderRadius: 12,
            }}
          >
            <MainSlider />
          </section>

          {/* ÜRÜNLER */}
          {groupedProducts.map((group, index) => (
            <div key={index} className="mt-0" style={{ position: "relative" }}>
              <Swiper
                slidesPerView={1}
                breakpoints={{
                  640: { slidesPerView: 2 },
                  768: { slidesPerView: 3 },
                  1024: { slidesPerView: 5 },
                }}
                spaceBetween={20}
                navigation
                modules={[Navigation]}
                style={{ position: "relative" }}
              >
                {group.map((p) => {
                  const b = getBadgeForProduct(p.id);
                  return (
                    <SwiperSlide key={p.id}>
                      <div
                        className="group transition-all duration-300 hover:shadow-xl hover:scale-[1.02] border rounded-xl shadow-md p-6 bg-white flex flex-col h-full relative"
                        style={{ overflow: "visible" }}
                      >
                        {b && (
                          <span
                            className="vl-badge"
                            style={{
                              ...getBadgePos(b?.position),
                              background: b?.bg || "#e60044",
                              color: b?.color || "#fff",
                              padding: "4px 10px",
                              borderRadius: "9999px",
                              fontWeight: 700,
                              fontSize: 12,
                              lineHeight: 1,
                              boxShadow: "0 2px 6px rgba(0,0,0,.2)",
                              pointerEvents: "none",
                              whiteSpace: "nowrap",
                            }}
                          >
                            {b?.text || "Badge"}
                          </span>
                        )}

                        <div className="relative w-full h-48 sm:h-52 mb-4 overflow-hidden rounded-md">
                          <img
                            src={p.img}
                            alt={p.name}
                            className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
                          />
                        </div>
                        <h3 className="font-semibold text-lg text-gray-800 tracking-wide">
                          {p.name}
                        </h3>
                        <p className="text-gray-400 text-sm mt-1">
                          Teknolojik cihaz
                        </p>
                        <p className="text-sm text-gray-600 mt-2 flex-grow">
                          {p.description}
                        </p>
                        <div className="flex items-center gap-1 text-yellow-500 text-sm mt-2">
                          <span>⭐</span>
                          <span>{p.rating}</span>
                        </div>
                        <p className="text-pink-600 font-semibold text-xl mt-1">
                          {p.price}
                        </p>
                        <button className="mt-4 px-5 py-2 bg-pink-600 text-white font-medium rounded-md hover:bg-pink-700 transition-all shadow-md">
                          İncele
                        </button>
                      </div>
                    </SwiperSlide>
                  );
                })}
              </Swiper>
            </div>
          ))}
        </main>

        <Footer />
      </div>

      {/* Sabit paneller */}
      <TargetMenu
        onChange={handleTargetChange}
        elements={
          selectedTarget === "ear"
            ? earElements
            : selectedTarget === "notification"
            ? notificationItems
            : selectedTarget === "badge"
            ? badgeElements
            : popupElements
        }
        onUpdate={handleUpdateElement}
        onRemove={handleRemoveElement}
        selectedTarget={selectedTarget}
        products={products}
      />

      <DocumentSidebar
        open={true}
        selectedTarget={selectedTarget}
        elements={{
          popup: popupElements,
          banner: bannerElements,
          ear: earElements,
          notification: notificationItems,
          badge: badgeElements,
        }}
        products={products}
      />

      {/* Modallar */}
      <PopupAction
        show={selectedTarget === "popup"}
        showButton={showButton}
        showCoupon={showCoupon}
        showCounter={showCountdown}
        elements={popupElements}
        onElementClick={() => {}}
      />

      {selectedTarget === "ear" && <EarComponent elements={earElements} />}

      <NotificationAction
        show={selectedTarget === "notification"}
        items={notificationItems}
      />
    </>
  );
}
