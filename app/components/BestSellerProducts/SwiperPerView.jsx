"use client";

import React from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";

import "./styles.css";

// import required modules
import { Pagination } from "swiper/modules";

import img1 from "../../../public/highlightedProducts/2.jpg";
import img2 from "../../../public/highlightedProducts/3.jpg";
import img3 from "../../../public/highlightedProducts/7.png";

export default function SwiperPerView() {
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
      <SwiperSlide>
        <Image
          width={300}
          height={300}
          alt="Imagem de produto"
          src={img1.src}
          className="rounded-xl shadow-xl"
        />
      </SwiperSlide>
      <SwiperSlide className="relative">
        <Image
          width={300}
          height={300}
          alt="Imagem de produto"
          src={img2.src}
          className="rounded-xl shadow-xl"
        />
        {/* <div className="absolute top-4 left-4">
          <h1 className="text-customColorRed font-bold">Produto da Inusi</h1>
        </div> */}
      </SwiperSlide>
      <SwiperSlide>
        <Image
          width={300}
          height={300}
          alt="Imagem de produto"
          src={img3.src}
          className="rounded-xl shadow-xl"
        />
      </SwiperSlide>
      <SwiperSlide>
        <Image
          width={300}
          height={300}
          alt="Imagem de produto"
          src={img1.src}
          className="rounded-xl shadow-xl"
        />
      </SwiperSlide>
      <SwiperSlide>
        <Image
          width={300}
          height={300}
          alt="Imagem de produto"
          src={img2.src}
          className="rounded-xl shadow-xl"
        />
      </SwiperSlide>
      <SwiperSlide>
        <Image
          width={300}
          height={300}
          alt="Imagem de produto"
          src={img3.src}
          className="rounded-xl shadow-xl"
        />
      </SwiperSlide>
    </Swiper>
  );
}
