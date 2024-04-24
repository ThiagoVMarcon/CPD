"use client";

import React from "react";
import Image from "next/image";
import { Carousel } from "flowbite-react";
import img1 from "../../../public/carousel/1.jpg";
import img2 from "../../../public/carousel/2.png";
import img3 from "../../../public/carousel/3.jpg";
import img4 from "../../../public/carousel/4.jpg";

export default function BannerCarousel() {
  const customTheme = {
    root: {
      base: "relative h-full w-full",
      leftControl:
        "absolute left-0 top-0 flex h-full items-center justify-center px-4 focus:outline-none",
      rightControl:
        "absolute right-0 top-0 flex h-full items-center justify-center px-4 focus:outline-none",
    },
    indicators: {
      active: {
        off: "bg-white/50 hover:bg-white dark:bg-gray-800/50 dark:hover:bg-gray-800",
        on: "bg-customColorRed dark:bg-gray-800",
      },
      base: "h-3 w-3 rounded-full",
      wrapper: "absolute bottom-5 left-1/2 flex -translate-x-1/2 space-x-3",
    },
    item: {
      base: "absolute left-1/2 top-[50%] lg:top-[30%] block w-full -translate-x-1/2 -translate-y-1/2",
      wrapper: {
        off: "w-full flex-shrink-0 transform cursor-default snap-center",
        on: "w-full flex-shrink-0 transform cursor-grab snap-center",
      },
    },
    control: {
      base: "inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/30 group-hover:bg-white/50 group-focus:outline-none group-focus:ring-4 group-focus:ring-white dark:bg-gray-800/30 dark:group-hover:bg-gray-800/60 dark:group-focus:ring-gray-800/70 sm:h-10 sm:w-10",
      icon: "h-5 w-5 text-white dark:text-gray-800 sm:h-6 sm:w-6",
    },
    scrollContainer: {
      base: "flex h-full snap-mandatory overflow-y-hidden overflow-x-scroll scroll-smooth rounded-xl",
      snap: "snap-x",
    },
  };

  return (
    <div className="px-4 lg:px-20 2xl:px-60 h-56 sm:h-64 xl:h-80 2xl:h-[550px]">
      <Carousel slideInterval={300000} theme={customTheme}>
        <Image
          src={img1.src}
          width={1000}
          height={500}
          quality={100}
          alt="..."
        />
        <Image
          width={1000}
          height={500}
          quality={100}
          src={img2.src}
          alt="..."
        />
        <Image
          width={1000}
          height={500}
          quality={100}
          src={img3.src}
          alt="..."
        />
        <Image
          width={1000}
          height={500}
          quality={100}
          src={img4.src}
          alt="..."
        />
      </Carousel>
    </div>
  );
}
