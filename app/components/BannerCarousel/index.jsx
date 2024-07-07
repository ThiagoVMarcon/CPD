"use client";

import React from "react";
import Image from "next/image";
import Typewriter from "typewriter-effect";
import bg from "../../../public/assets/bgfull.png";

export default function BannerCarousel() {
  return (
    <div className="w-full h-screen relative">
      {/* Imagem de fundo */}
      <Image
        fill
        src={bg.src}
        alt="Imagem Inusi"
        quality={50}
        className="object-cover object-[-240px] lg:object-center"
      />

      {/* Sobreposição escura */}
      {/* <div className="absolute inset-0 bg-black opacity-50 z-0"></div> */}

      {/* Texto de boas-vindas */}
      {/* <div className="text-2xl md:text-4xl lg:text-5xl 2xl:text-6xl text-white font-bold mb-4 absolute z-10 top-[40%] px-4 lg:px-20 2xl:px-60">
        Bem-vindo à Inusi!
      </div> */}

      {/* Texto com efeito de máquina de escrever */}
      {/* <div className="absolute top-[50%] px-4 lg:px-20 2xl:px-60 text-white text-start z-10">
        <div className="text-xl md:text-2xl lg:text-3xl 2xl:text-4xl flex justify-center items-center">
          <span className="font-semibold">Desenvolvemos produtos&nbsp;</span>
          <Typewriter
            options={{
              strings: [
                "<strong style='color:#BA1F49'>personalizados</strong>",
                "<strong style='color:#BA1F49'>criativos</strong>",
                "<strong style='color:#BA1F49'>únicos</strong>",
                "<strong style='color:#BA1F49'>de alta qualidade</strong>",
              ],
              autoStart: true,
              loop: true,
              deleteSpeed: 50,
              delay: 75,
              pauseFor: 1500,
            }}
          />
        </div>
      </div> */}
    </div>
  );
}
