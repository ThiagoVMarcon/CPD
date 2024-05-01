import React from "react";
import ProductsList from "./ProductsList";

export default function InfoBusiness() {
  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-col gap-6">
        <div className="text-[35px] lg:text-[40px] xl:text-[50px] text-customColorDarkGray font-extrabold flex flex-col flex-wrap gap-2">
          <span className="bg-customColorRed text-customColorWhite px-2 w-fit">
            Produtos
          </span>
          <span className="bg-customColorRed text-customColorWhite px-2 w-fit">
            Personalizáveis
          </span>
        </div>
        <div>
          <h2 className="text-customColorDarkGray font-semibold text-[18px] lg:text-[25px]">
            Um dos principais diferenciais da Inusi é a possibilidade de
            personalizar nossos produtos de acordo com a sua necessidade, desde
            a escolha das cores até a aplicação de logos.
          </h2>
        </div>
      </div>
      <div>
        <ProductsList />
      </div>
    </div>
  );
}
