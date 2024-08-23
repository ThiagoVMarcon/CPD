"use client";

import React from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";

import "./styles.css";

import { Pagination } from "swiper/modules";

export default function SwiperPerView({ releasedProducts }) {
  return (
    <Swiper
      breakpoints={{
        340: {
          slidesPerView: 1,
          spaceBetween: 10,
        },
        640: {
          slidesPerView: 1,
          spaceBetween: 20,
        },
        768: {
          slidesPerView: 2,
          spaceBetween: 40,
        },
        1024: {
          slidesPerView: 3,
          spaceBetween: 50,
        },
      }}
      spaceBetween={30}
      pagination={{
        clickable: true,
      }}
      modules={[Pagination]}
      className="mySwiper"
    >
      {releasedProducts &&
        releasedProducts.map((product, index) => (
          <SwiperSlide key={index}>
            <Image
              width={300}
              height={300}
              alt="Imagem de produto"
              quality={100}
              src={product.files[0].fileUrl}
              className="rounded-xl shadow-lg !object-contain bg-customColorWhite p-2"
            />
          </SwiperSlide>
        ))}
    </Swiper>
  );
}
