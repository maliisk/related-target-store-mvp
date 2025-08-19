import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

export default function MainSlider() {
  const slides = [
    { img: "/images/s2.png", alt: "Macbook" },
    { img: "/images/a2.png", alt: "iPhone" },
    { img: "/images/k1.png", alt: "iPad" },
  ];

  // Tek noktadan kontrol edilen, ekrana göre esneyen yükseklik
  const SLIDER_HEIGHT = "clamp(240px, 36vw, 520px)";

  return (
    <div className="main-slider w-full" style={{ height: SLIDER_HEIGHT }}>
      {/* Swiper katmanlarını %100 yüksekliğe zorla */}
      <style>{`
        .main-slider .swiper,
        .main-slider .swiper-wrapper,
        .main-slider .swiper-slide {
          height: 100% !important;
        }
      `}</style>

      <Swiper
        slidesPerView={1}
        loop
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        pagination={{ clickable: true, dynamicBullets: true }}
        navigation
        modules={[Autoplay, Pagination, Navigation]}
        className="h-full rounded-lg overflow-hidden"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <img
              src={slide.img}
              alt={slide.alt}
              className="w-full h-full object-contain"
              /* daha dolu görünmesini istersen object-cover yapabilirsin */
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
