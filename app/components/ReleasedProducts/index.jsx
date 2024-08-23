import React from "react";
import SwiperPerView from "./SwiperPerView";

export default function ReleasedProducts({ releasedProducts }) {
  return (
    <div className="flex flex-col">
      <div className="px-4 lg:px-20 2xl:px-60">
        <h1 className="text-[35px] lg:text-[40px] xl:text-[50px] text-customColorDarkGray font-extrabold">
          Nossos lançamentos
        </h1>
        <h1 className="text-[25px] lg:text-[30px] text-customColorDarkGray font-extrabold">
          Estamos sempre desenvolvendo novos produtos, confira!
        </h1>
      </div>
      <div className="px-4 md:px-0">
        <SwiperPerView releasedProducts={releasedProducts} />
      </div>
    </div>
  );
}
