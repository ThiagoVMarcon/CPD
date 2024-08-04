import React from "react";
import SwiperComponent from "../SwiperComponent";
import Card from "../Card";
import SwiperPerView from "./SwiperPerView";

export default function BestSellerProducts({ bestSellerProducts }) {
  return (
    <div className="flex flex-col">
      <div className="px-4 lg:px-20 2xl:px-60">
        <h1 className="text-[35px] lg:text-[40px] xl:text-[50px] text-customColorDarkGray font-extrabold">
          Descubra os Favoritos
        </h1>
        <h1 className="text-[25px] lg:text-[30px] text-customColorDarkGray font-extrabold">
          Nossos produtos mais vendidos!
        </h1>
      </div>
      <div className="px-4 md:px-0">
        <SwiperPerView bestSellerProducts={bestSellerProducts} />
      </div>
    </div>
  );
}
