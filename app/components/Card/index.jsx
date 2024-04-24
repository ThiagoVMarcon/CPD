import React from "react";
import Image from "next/image";

import img1 from "../../../public/highlightedProducts/2.jpg";
import img2 from "../../../public/highlightedProducts/3.jpg";
import img3 from "../../../public/highlightedProducts/7.png";

export default function Card() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 justify-between pt-[50px]">
      <div className="flex flex-col justify-between w-[300px] h-[300px] rounded-xl shadow-xl">
        <Image
          width={300}
          height={300}
          className="rounded-t-xl h-screen"
          src={img1.src}
          alt="Imagem produto"
        />
        <div className="bg-customColorRed p-4 text-customColorWhite font-bold rounded-b-xl">
          Teste
        </div>
      </div>
      <div className="flex flex-col justify-between w-[300px] h-[300px] rounded-xl shadow-xl">
        <Image
          width={300}
          height={300}
          className="rounded-t-xl h-screen"
          src={img2.src}
          alt="Imagem produto"
        />
        <div className="bg-customColorRed p-4 text-customColorWhite font-bold rounded-b-xl">
          Teste
        </div>
      </div>
      <div className="flex flex-col justify-between w-[300px] h-[300px] rounded-xl shadow-xl">
        <Image
          width={300}
          height={300}
          className="rounded-t-xl h-screen"
          src={img3.src}
          alt="Imagem produto"
        />
        <div className="bg-customColorRed p-4 text-customColorWhite font-bold rounded-b-xl">
          Teste
        </div>
      </div>
      <div className="flex flex-col justify-between w-[300px] h-[300px] rounded-xl shadow-xl">
        <Image
          width={300}
          height={300}
          className="rounded-t-xl h-screen"
          src={img1.src}
          alt="Imagem produto"
        />
        <div className="bg-customColorRed p-4 text-customColorWhite font-bold rounded-b-xl">
          Teste
        </div>
      </div>
    </div>
  );
}
