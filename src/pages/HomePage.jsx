import React, { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import MainSlider from "../components/MainSlider";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

import TargetMenu from "../components/TargetMenu";
import PopupAction from "../target/PopupAction";
import BannerAction from "../target/BannerAction";
import NotificationAction from "../target/NotificationAction";
// import BadgeAction from "../target/BadgeAction"; // artık gerek yok

// EarComponent (değişmedi)
const EarComponent = ({ elements }) => {
  const [isOpen, setIsOpen] = useState(false);
  const sideTextEl = elements.find((el) => el.type === "earSideText");
  const coupons = elements.filter((el) => el.type === "earCoupon");

  const copyToClipboard = (code) => {
    if (!code) return;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(code);
      alert("Kupon kodu kopyalandı!");
    }
  };

  return (
    <div
      id="vl-ear-container"
      style={{
        position: "fixed",
        right: 0,
        top: "25%",
        width: isOpen ? 340 : 40,
        height: 230,
        backgroundColor: isOpen ? "#dedfda" : "#0254cd",
        borderRadius: isOpen ? "5px 0 0 5px" : "5px",
        boxShadow: "0 0 10px rgba(0,0,0,0.15)",
        fontFamily: "'Roboto', sans-serif",
        display: "flex",
        flexDirection: "row",
        transition: "width 0.3s ease",
        overflow: "hidden",
        userSelect: "none",
        zIndex: 10000,
      }}
    >
      <div
        style={{
          backgroundColor: "#0254cd",
          color: "white",
          width: 40,
          cursor: "pointer",
          writingMode: "vertical-lr",
          textAlign: "center",
          fontWeight: "700",
          fontSize: "0.85rem",
          padding: "5px 0",
          borderRadius: "5px 0 0 5px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transform: isOpen ? "rotate(0deg)" : "rotate(180deg)",
          transition: "transform 0.3s",
        }}
        title={sideTextEl?.text || "Ali Sana Özel"}
        onClick={() => setIsOpen(!isOpen)}
      >
        {sideTextEl?.text || "Ali Sana Özel"}
      </div>

      {isOpen && (
        <div
          style={{
            flex: 1,
            padding: "0.5rem 1rem",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            height: "100%",
            backgroundColor: "#dedfda",
            borderRadius: "0 5px 5px 0",
            boxSizing: "border-box",
            textAlign: "center",
          }}
        >
          {coupons.length > 0 && (
            <>
              <div
                style={{
                  padding: 15,
                  fontWeight: 700,
                  fontSize: "14px",
                  textTransform: "uppercase",
                  marginBottom: 5,
                  color: "#0254cd",
                }}
              >
                {coupons[0].title || "Customizable Title Text 1"}
              </div>
              <div
                style={{
                  fontSize: "12px",
                  fontWeight: 500,
                  marginBottom: 15,
                  lineHeight: 1.4,
                  color: "#0254cd",
                }}
              >
                {coupons[0].description || "Customizable Description text 1"}
              </div>
            </>
          )}

          <div
            onClick={() => copyToClipboard(coupons[0]?.couponCode)}
            title="Kupon kodunu kopyala"
            style={{
              border: "3px dashed #0254cd",
              borderRadius: 5,
              padding: "6px 20px",
              fontWeight: "700",
              fontSize: "1.1rem",
              cursor: "pointer",
              userSelect: "all",
              color: "#0254cd",
              textAlign: "center",
              marginBottom: 15,
              width: "fit-content",
              alignSelf: "center",
              backgroundColor: "#e9effd",
            }}
          >
            {coupons[0]?.couponCode || "Customizable1"}
          </div>

          <button
            onClick={() => copyToClipboard(coupons[0]?.couponCode)}
            style={{
              width: 120,
              backgroundColor: "#0254cd",
              color: "white",
              fontWeight: "700",
              borderRadius: 5,
              padding: "8px 0",
              cursor: "pointer",
              border: "none",
              alignSelf: "center",
            }}
          >
            KOPYALA
          </button>

          <div
            onClick={() => setIsOpen(false)}
            style={{
              fontSize: "0.9rem",
              textAlign: "right",
              color: "#0254cd",
              cursor: "pointer",
              marginTop: 10,
            }}
          >
            Kapat
          </div>
        </div>
      )}
    </div>
  );
};

export default function HomePage() {
  const [selectedTarget, setSelectedTarget] = useState(null);

  // Target state’leri
  const [popupElements, setPopupElements] = useState([]);
  const [earElements, setEarElements] = useState([]);
  const [notificationItems, setNotificationItems] = useState([]);
  const [badgeElements, setBadgeElements] = useState([]); // {type:'badgeItem', text,color, productId}
  const [sidebarVisible, setSidebarVisible] = useState(true);

  const handleTargetChange = (target, elements) => {
    setSelectedTarget(target);
    if (target === "ear") setEarElements(elements);
    else if (target === "notification") setNotificationItems(elements);
    else if (target === "badge") setBadgeElements(elements);
    else setPopupElements(elements);
  };

  const handleCloseSidebar = () => setSidebarVisible(false);

  const handleUpdateElement = (index, updatedData) => {
    if (selectedTarget === "ear") {
      const updated = [...earElements];
      updated[index] = { ...updated[index], ...updatedData };
      setEarElements(updated);
    } else if (selectedTarget === "notification") {
      const updated = [...notificationItems];
      updated[index] = { ...updated[index], ...updatedData };
      setNotificationItems(updated);
    } else if (selectedTarget === "badge") {
      const updated = [...badgeElements];
      updated[index] = { ...updated[index], ...updatedData };
      setBadgeElements(updated);
    } else {
      const updated = [...popupElements];
      updated[index] = { ...updated[index], ...updatedData };
      setPopupElements(updated);
    }
  };

  const handleRemoveElement = (index) => {
    if (selectedTarget === "ear") {
      const updated = [...earElements];
      updated.splice(index, 1);
      setEarElements(updated);
    } else if (selectedTarget === "notification") {
      const updated = [...notificationItems];
      updated.splice(index, 1);
      setNotificationItems(updated);
    } else if (selectedTarget === "badge") {
      const updated = [...badgeElements];
      updated.splice(index, 1);
      setBadgeElements(updated);
    } else {
      const updated = [...popupElements];
      updated.splice(index, 1);
      setPopupElements(updated);
    }
  };

  // Ürünler
  const products = [
    {
      id: 1,
      name: "Macbook Pro",
      price: "₺49.999",
      img: "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mbp14-spacegray-select-202310?wid=640&hei=640&fmt=jpeg&qlt=90&.v=1696964122967",
      description:
        "Güçlü performansı ve ince tasarımıyla öne çıkan dizüstü bilgisayar.",
      rating: 4.6,
    },
    {
      id: 2,
      name: "iPhone 13",
      price: "₺34.999",
      img: "https://cdn.dsmcdn.com/ty1592/prod/QC/20241024/22/0c7a9b5d-d211-3f52-a779-9a17ba66903c/1_org_zoom.jpg",
      description:
        "Yüksek kaliteli kamera ve hızlı işlemciye sahip akıllı telefon.",
      rating: 4.3,
    },
    {
      id: 3,
      name: "iPad 10.9",
      price: "₺22.999",
      img: "https://productimages.hepsiburada.net/s/337/375-375/110000294957844.jpg",
      description:
        "Taşınabilirliği ve büyük ekranıyla günlük kullanıma ideal tablet.",
      rating: 4.1,
    },
    {
      id: 4,
      name: "Apple Watch",
      price: "₺14.999",
      img: "https://cdn.vatanbilgisayar.com/Upload/PRODUCT/apple/thumb/141215-1_large.jpg",
      description: "Sağlık ve bildirim takibi için akıllı kol saati.",
      rating: 4.4,
    },
    {
      id: 5,
      name: "iMac",
      price: "₺59.999",
      img: "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/imac-24-og-202310?wid=1200&hei=630&fmt=jpeg&qlt=95&.v=1697311605684",
      description:
        "Tasarım ve performansı bir arada sunan masaüstü bilgisayar.",
      rating: 4.7,
    },
    {
      id: 6,
      name: "AirPods Pro",
      price: "₺7.999",
      img: "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/MQD83?wid=600&hei=600&fmt=jpeg&qlt=95&.v=1660803972361",
      description: "Aktif gürültü engelleme ve yüksek ses kalitesi.",
      rating: 4.2,
    },
    {
      id: 7,
      name: "Mac Mini",
      price: "₺32.499",
      img: "https://amso.eu/hpeciai/cad089a6135c85fe5036489ae544bd4f/eng_pl_Apple-Mac-Mini-7-1-A1347-i5-4278U-2x2-6GHz-8GB-480GB-SSD-WiFi-HDMI-OSX-254222_1.jpg",
      description: "Kompakt yapısı ve güçlü donanımı ile masaüstü çözüm.",
      rating: 4.0,
    },
    {
      id: 8,
      name: "Apple TV",
      price: "₺9.499",
      img: "https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/apple-tv-og-202210?wid=1200&hei=630&fmt=jpeg&qlt=90&.v=1664384900290",
      description: "Akıllı televizyon deneyimi için medya oynatıcı.",
      rating: 3.9,
    },
    {
      id: 9,
      name: "iPhone 15 Pro Max",
      price: "₺64.999",
      img: "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/iphone-15-pro-model-unselect-gallery-1-202309?wid=5120&hei=2880&fmt=jpeg&qlt=90&.v=1692829091143",
      description: "Son teknolojiyle donatılmış üst düzey akıllı telefon.",
      rating: 4.8,
    },
    {
      id: 10,
      name: "Magic Keyboard",
      price: "₺3.999",
      img: "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/MK2A3?wid=2000&hei=2000&fmt=jpeg&qlt=90&.v=1623174668000",
      description: "Konforlu yazım deneyimi sunan kablosuz klavye.",
      rating: 4.1,
    },
  ];

  // slider grupları
  const groupedProducts = [];
  for (let i = 0; i < products.length; i += 5)
    groupedProducts.push(products.slice(i, i + 5));

  const showButton = popupElements.some((el) => el.type === "button");
  const showCoupon = popupElements.some((el) => el.type === "coupon");
  const showCountdown = popupElements.some((el) => el.type === "timer");
  const bannerElements = popupElements.filter((el) =>
    el.type.startsWith("banner")
  );

  return (
    <>
      <Header />

      <main
        className={`px-6 py-12 space-y-14 bg-gradient-to-b from-[#fefefe] via-[#f7f9fc] to-[#e7ecf3] min-h-screen ${
          sidebarVisible ? "ml-80" : ""
        } `}
      >
        <MainSlider />

        {groupedProducts.map((group, index) => (
          <div key={index} className="mt-4">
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
            >
              {group.map((product) => {
                const badgesForProduct = badgeElements.filter(
                  (b) =>
                    b.type === "badgeItem" && Number(b.productId) === product.id
                );
                return (
                  <SwiperSlide key={product.id}>
                    <div
                      id={`product-card-${product.id}`}
                      data-product-id={product.id}
                      className="product-card group transition-all duration-300 hover:shadow-xl hover:scale-[1.02] border rounded-xl shadow-md p-6 bg-white flex flex-col h-full relative"
                    >
                      {/* 🏷️ BADGE OVERLAY */}
                      {badgesForProduct.length > 0 && (
                        <div className="absolute top-3 left-3 flex flex-col gap-2 z-10">
                          {badgesForProduct.map((b) => (
                            <span
                              key={b.id}
                              style={{ backgroundColor: b.color || "#ff1744" }}
                              className="text-white text-xs font-semibold rounded-full px-2 py-1 shadow"
                            >
                              {b.text || "Badge"}
                            </span>
                          ))}
                        </div>
                      )}

                      <div className="relative w-full h-48 sm:h-52 mb-4 overflow-hidden rounded-md">
                        <img
                          src={product.img}
                          alt={product.name}
                          className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <h3 className="font-semibold text-lg text-gray-800 tracking-wide">
                        {product.name}
                      </h3>
                      <p className="text-gray-400 text-sm mt-1">
                        Teknolojik cihaz
                      </p>
                      <p className="text-sm text-gray-600 mt-2 flex-grow">
                        {product.description}
                      </p>
                      <div className="flex items-center gap-1 text-yellow-500 text-sm mt-2">
                        <span>⭐</span>
                        <span>{product.rating}</span>
                      </div>
                      <p className="text-pink-600 font-semibold text-xl mt-1">
                        {product.price}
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

      {sidebarVisible && (
        <TargetMenu
          onChange={handleTargetChange}
          onClose={handleCloseSidebar}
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
          products={products} // badge dropdown için
        />
      )}

      {selectedTarget === "popup" && (
        <PopupAction
          show={true}
          showButton={showButton}
          showCoupon={showCoupon}
          showCounter={showCountdown}
          elements={popupElements}
          onElementClick={() => {}}
        />
      )}

      {selectedTarget === "banner" && (
        <BannerAction elements={bannerElements} onElementClick={() => {}} />
      )}

      {selectedTarget === "ear" && <EarComponent elements={earElements} />}

      {/* 🔔 navbar içinde */}
      <NotificationAction
        show={selectedTarget === "notification"}
        items={notificationItems}
      />

      <Footer />
    </>
  );
}
