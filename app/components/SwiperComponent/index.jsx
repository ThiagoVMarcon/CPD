"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";

import "./styles.css";

import { EffectCoverflow, Pagination } from "swiper/modules";
import Image from "next/image";

export default function SwiperComponent({ highlightedProductsImages }) {
  console.log(highlightedProductsImages.filter((c) => c.url));
  return (
    <>
      <Swiper
        effect={"coverflow"}
        grabCursor={true}
        centeredSlides={true}
        slidesPerView={"auto"}
        coverflowEffect={{
          rotate: 50,
          stretch: 0,
          depth: 100,
          modifier: 1,
          slideShadows: true,
        }}
        pagination={true}
        modules={[EffectCoverflow, Pagination]}
        className="mySwiper"
      >
        {highlightedProductsImages.map((image, index) => (
          <SwiperSlide key={image.id}>
            <Image
              width={300}
              height={300}
              alt="Imagem de produto"
              src={image.url}
              className="rounded-xl"
              unoptimized
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </>
  );
}
