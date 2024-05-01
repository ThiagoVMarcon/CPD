import React from "react";
import Image from "next/image";

import img1 from "../../../public/productsList/champanheira.jpg";
import img2 from "../../../public/productsList/tacas.png";
import img3 from "../../../public/productsList/copo.png";
import img4 from "../../../public/productsList/acessorio.jpg";

export default function ProductsList() {
  return (
    <div className="w-full flex flex-col lg:flex-row gap-6 justify-center lg:justify-between items-center py-10">
      <div className="flex flex-col items-center gap-10 lg:h-[250px]">
        <h1 className="text-customColorDarkGray text-[25px] lg:text-[30px] font-semibold">
          Champanheiras
        </h1>
        <div>
          <Image
            src={img1.src}
            width={200}
            height={100}
            alt="Imagem produto"
            className="hover:scale-125 hover:cursor-pointer transition duration-300"
          />
        </div>
      </div>
      <div className="bg-customColorDarkGray opacity-15 w-full h-[2px] my-4 lg:hidden" />
      <div className="flex flex-col items-center gap-10 lg:h-[250px]">
        <h1 className="text-customColorDarkGray text-[25px] lg:text-[30px] font-semibold">
          Taças
        </h1>
        <div>
          <Image
            src={img2.src}
            width={200}
            height={100}
            alt="Imagem produto"
            className="hover:scale-125 hover:cursor-pointer transition duration-300"
          />
        </div>
      </div>
      <div className="bg-customColorDarkGray opacity-15 w-full h-[2px] my-4 lg:hidden" />
      <div className="flex flex-col items-center gap-10 lg:h-[250px]">
        <h1 className="text-customColorDarkGray text-[25px] lg:text-[30px] font-semibold">
          Copos
        </h1>
        <div>
          <Image
            src={img3.src}
            width={200}
            height={100}
            alt="Imagem produto"
            className="hover:scale-125 hover:cursor-pointer transition duration-300"
          />
        </div>
      </div>
      <div className="bg-customColorDarkGray opacity-15 w-full h-[2px] my-4 lg:hidden" />
      <div className="flex flex-col items-center gap-10 lg:h-[250px]">
        <h1 className="text-customColorDarkGray text-[25px] lg:text-[30px] font-semibold">
          Acessórios
        </h1>
        <div>
          <Image
            src={img4.src}
            width={200}
            height={100}
            alt="Imagem produto"
            className="hover:scale-125 hover:cursor-pointer transition duration-300"
          />
        </div>
      </div>
    </div>
  );
}
