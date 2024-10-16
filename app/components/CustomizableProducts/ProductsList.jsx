import React from "react";
import Image from "next/image";

export default function ProductsList({ customizableProducts }) {
  const champanheira = customizableProducts.find(
    (item) => item.categoriaproduto === "champanheira"
  );
  const taca = customizableProducts.find(
    (item) => item.categoriaproduto === "taca"
  );
  const copo = customizableProducts.find(
    (item) => item.categoriaproduto === "copo"
  );
  const acessorio = customizableProducts.find(
    (item) => item.categoriaproduto === "acessorio"
  );

  return (
    <div className="w-full flex flex-col lg:flex-row gap-6 justify-center lg:justify-between items-center py-10">
      <div className="flex flex-col items-center gap-10 lg:h-[320px]">
        <h1 className="text-customColorDarkGray text-[25px] lg:text-[30px] font-semibold">
          Champanheiras
        </h1>
        <div className="w-[300px] h-[300px] relative">
          <Image
            src={champanheira.files[0].fileUrl}
            fill
            alt="Imagem produto"
            className="hover:scale-105 hover:cursor-pointer transition duration-300 object-contain"
          />
        </div>
      </div>
      <div className="bg-customColorDarkGray opacity-15 w-full h-[2px] my-4 lg:hidden" />
      <div className="flex flex-col items-center gap-10 lg:h-[320px]">
        <h1 className="text-customColorDarkGray text-[25px] lg:text-[30px] font-semibold">
          Taças
        </h1>
        <div className="w-[300px] h-[300px] relative">
          <Image
            src={taca.files[0].fileUrl}
            fill
            alt="Imagem produto"
            className="hover:scale-105 hover:cursor-pointer transition duration-300 object-contain"
          />
        </div>
      </div>
      <div className="bg-customColorDarkGray opacity-15 w-full h-[2px] my-4 lg:hidden" />
      <div className="flex flex-col items-center gap-10 lg:h-[320px]">
        <h1 className="text-customColorDarkGray text-[25px] lg:text-[30px] font-semibold">
          Copos
        </h1>
        <div className="w-[300px] h-[300px] relative">
          <Image
            src={copo.files[0].fileUrl}
            fill
            alt="Imagem produto"
            className="hover:scale-105 hover:cursor-pointer transition duration-300 object-contain"
          />
        </div>
      </div>
      <div className="bg-customColorDarkGray opacity-15 w-full h-[2px] my-4 lg:hidden" />
      <div className="flex flex-col items-center gap-10 lg:h-[320px]">
        <h1 className="text-customColorDarkGray text-[25px] lg:text-[30px] font-semibold">
          Acessórios
        </h1>
        <div className="w-[300px] h-[300px] relative">
          <Image
            src={acessorio.files[0].fileUrl}
            fill
            alt="Imagem produto"
            className="hover:scale-105 hover:cursor-pointer transition duration-300 object-contain"
          />
        </div>
      </div>
    </div>
  );
}
