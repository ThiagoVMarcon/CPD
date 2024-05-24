"use client";

import React from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";

import "./styles.css";

import { Pagination } from "swiper/modules";

import img1 from "../../../public/favoritos/1.jpg";
import img2 from "../../../public/favoritos/2.jpg";
import img3 from "../../../public/favoritos/3.JPG";
import img4 from "../../../public/favoritos/4.jpg";
import img5 from "../../../public/favoritos/5.jpg";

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
      <SwiperSlide className="relative">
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
          src={img4.src}
          className="rounded-xl shadow-xl"
        />
      </SwiperSlide>
      <SwiperSlide>
        <Image
          width={300}
          height={300}
          alt="Imagem de produto"
          src={img5.src}
          className="rounded-xl shadow-xl"
        />
      </SwiperSlide>
    </Swiper>
  );
}
