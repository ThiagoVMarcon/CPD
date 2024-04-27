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
      {/* <h1 className="text-customColorRed text-[75px] font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-customColorRed to-red-500">
        I N U S I
      </h1> */}
      <div>
        <h1 className="text-[25px] lg:text-[50px] font-bold flex flex-row gap-2">
          Produtos feitos para{" "}
          <div>
            <span className="bg-customColorRed text-customColorWhite px-2">
              usar
            </span>
            ,
          </div>
        </h1>
        <h1 className="text-[25px] lg:text-[50px] font-bold flex flex-row gap-2">
          <span className="bg-customColorRed text-customColorWhite px-2">
            perfeitos
          </span>{" "}
          para decorar!
        </h1>
      </div>
    </div>
  );
}
