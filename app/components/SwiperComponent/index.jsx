"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";

import "./styles.css";

import { EffectCoverflow, Pagination } from "swiper/modules";
import Image from "next/image";

import img1 from "../../../public/destaques/1.jpg";
import img2 from "../../../public/destaques/2.png";
import img3 from "../../../public/destaques/3.jpg";
import img4 from "../../../public/destaques/4.jpg";
import img5 from "../../../public/destaques/5.jpg";

export default function SwiperComponent() {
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
        <SwiperSlide>
          <Image
            width={300}
            height={300}
            alt="Imagem de produto"
            src={img1.src}
            className="rounded-xl"
          />
        </SwiperSlide>
        <SwiperSlide>
          <Image
            width={300}
            height={300}
            alt="Imagem de produto"
            src={img2.src}
            className="rounded-xl"
          />
        </SwiperSlide>
        <SwiperSlide>
          <Image
            width={300}
            height={300}
            alt="Imagem de produto"
            src={img3.src}
            className="rounded-xl"
          />
        </SwiperSlide>
        <SwiperSlide>
          <Image
            width={300}
            height={300}
            alt="Imagem de produto"
            src={img4.src}
            className="rounded-xl"
          />
        </SwiperSlide>
        <SwiperSlide>
          <Image
            width={300}
            height={300}
            alt="Imagem de produto"
            src={img5.src}
            className="rounded-xl"
          />
        </SwiperSlide>
      </Swiper>
    </>
  );
}
