import React from "react";
import logo from "../../../public/assets/logo.jpeg";
import Image from "next/image";

export default function HomeFirstCTA() {
  return (
    <div className="flex flex-col gap-4 items-center">
      <div className="hidden lg:block">
        <Image src={logo.src} width={400} height={40} alt="Logotipo INUSI" />
      </div>
      <div className="block lg:hidden">
        <Image src={logo.src} width={200} height={40} alt="Logotipo INUSI" />
      </div>
      <div className="flex flex-col items-center justify-center">
        <h1 className="text-[25px] lg:text-[50px] font-bold flex flex-row gap-2 text-center">
          Produtos feitos para usar,
        </h1>
        <h1 className="text-[25px] lg:text-[50px] font-bold flex flex-row gap-2 text-center">
          perfeitos para decorar!
        </h1>
      </div>
    </div>
  );
}
