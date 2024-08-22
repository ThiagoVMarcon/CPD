import React from "react";
import SwiperComponent from "../SwiperComponent";

export default function newProducts({ newProducts }) {
  return (
    <div className="flex flex-col">
      <div>
        <h1 className="text-[35px] lg:text-[40px] xl:text-[50px] text-customColorDarkGray font-extrabold">
          Descubra o Novo
        </h1>
        <h1 className="text-[25px] lg:text-[30px] text-customColorDarkGray font-extrabold">
          Nossos lançamentos!
        </h1>
      </div>
      <div>
        <SwiperComponent newProducts={newProducts} />
      </div>
    </div>
  );
}
