import React from "react";
import SwiperComponent from "../SwiperComponent";

export default function HighlightedProducts() {
  return (
    <div className="flex flex-col">
      <div>
        <h1 className="text-[30px] lg:text-[40px] xl:text-[50px] text-customColorRed font-extrabold">
          Descubra o melhor
        </h1>
        <h1 className="text-[20px] lg:text-[30px] text-customColorRed font-extrabold">
          Nossos destaques imperdíveis!
        </h1>
      </div>
      <div>
        <SwiperComponent />
      </div>
    </div>
  );
}
