import React from "react";
import SwiperComponent from "../SwiperComponent";
import Card from "../Card";

export default function BestSellerProducts() {
  return (
    <div className="flex flex-col">
      <div>
        <h1 className="text-[30px] lg:text-[40px] xl:text-[50px] text-customColorRed font-extrabold">
          Descubra os Favoritos
        </h1>
        <h1 className="text-[20px] lg:text-[30px] text-customColorRed font-extrabold">
          Nossos produtos mais vendidos!
        </h1>
      </div>
      <div>
        {/* <SwiperComponent /> */}
        <Card />
      </div>
    </div>
  );
}
