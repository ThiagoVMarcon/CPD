import React from "react";
import SwiperComponent from "../SwiperComponent";

export default function HighlightedProducts({ highlightedProductsImages }) {
  return (
    <div className="flex flex-col">
      <div>
        <h1 className="text-[35px] lg:text-[40px] xl:text-[50px] text-customColorDarkGray font-extrabold">
          Descubra o melhor
        </h1>
        <h1 className="text-[25px] lg:text-[30px] text-customColorDarkGray font-extrabold">
          Nossos destaques!
        </h1>
      </div>
      <div>
        {highlightedProductsImages && (
          <SwiperComponent highlightedProductsImages={highlightedProductsImages} />
        )}
      </div>
    </div>
  );
}
