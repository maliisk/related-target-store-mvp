import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

export default function MainSlider() {
  const slides = [
    {
      img: "/images/s2.png",
      alt: "Macbook",
    },
    {
      img: "/images/a2.png",
      alt: "iPhone",
    },
    {
      img: "/images/k1.png",
      alt: "iPad",
    },
  ];

  return (
    <div className="w-full max-h-[750px]">
      <Swiper
        slidesPerView={1}
        loop={true}
        autoplay={{
          delay: 4000,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
          dynamicBullets: true,
        }}
        navigation={true}
        modules={[Autoplay, Pagination, Navigation]}
        className="rounded-lg overflow-hidden"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <img
              src={slide.img}
              alt={slide.alt}
              className="w-full h-[250px] sm:h-[400px] md:h-[550px] lg:h-[650px] xl:h-[750px] object-cover"
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
