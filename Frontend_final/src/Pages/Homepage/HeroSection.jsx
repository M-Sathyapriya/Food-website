import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

import banner1 from "./../../Assets/Bg-image.jpg";
import banner2 from "./../../Assets/Bg-image2.jpg";
import banner3 from "./../../Assets/Bg-image3.jpg";

const HeroSection = () => {
  const slides = [banner1, banner2, banner3];

  return (
    <div style={{ position: "relative", height: "100vh" }}>
      {/* Overlay Text */}
      <div
        style={{
          position: "absolute",
          zIndex: 10,
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          color: "white",
          textAlign: "center",
          fontSize: "5rem",
          fontWeight: "bold",
          fontFamily: "Poppins, sans-serif",
          textShadow: "2px 2px 10px rgba(0,0,0,0.7)",
        }}
      >
        Welcome to Food World!
      </div>

      {/* Swiper Carousel */}
      <Swiper
        modules={[Autoplay]}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        loop={true}
        style={{ height: "100%" }}
      >
        {slides.map((image, index) => (
          <SwiperSlide key={index}>
            <img
              src={image}
              alt={`Slide ${index + 1}`}
              style={{
                width: "100%",
                height: "100vh",
                objectFit: "cover",
              }}
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default HeroSection;
