import React from "react";
import Link from "next/link";
import MapComponent from "../components/MapComponent";
import CoverPage from "../components/CoverPage";
import cover from "../../public/assets/cover2.jpg";

export default function ContactPage() {
  return (
    <div>
      <div>
        <CoverPage cover={cover} />
      </div>
      <div className="w-full flex flex-col">
        <div className="px-4 lg:px-20 2xl:px-60 py-10 lg:py-10">
          <h1 className="text-[35px] lg:text-[40px] xl:text-[50px] text-customColorDarkGray font-extrabold">
            Entre em contato conosco!
          </h1>
          <h1 className="text-[25px] lg:text-[30px] text-customColorDarkGray font-extrabold">
            Estamos disponíveis para responder às suas perguntas e fornecer
            assistência pelos seguintes meios:
          </h1>
        </div>
        <div className="px-4 lg:px-20 2xl:px-60 py-10 lg:py-10">
          <div className="flex flex-col items-center">
            <h2 className="bg-customColorRed text-customColorWhite text-[20px] lg:text-[40px] font-semibold px-2 w-fit mb-4">
              E-mail
            </h2>
            <Link
              href={process.env.NEXT_PUBLIC_INUSI_EMAIL}
              className="text-customColorDarkGray hover:text-customColorRed hover:text-customColorRed:hover mb-4"
            >
              <span className="text-[25px] font-bold">vendas@inusi.com.br</span>
            </Link>
            <h2 className="bg-customColorRed text-customColorWhite text-[20px] lg:text-[40px] font-semibold px-2 w-fit mb-2">
              Telefones
            </h2>
            <div className="flex mb-4">
              <Link
                href={process.env.NEXT_PUBLIC_INUSI_PHONE_1}
                className="text-customColorDarkGray hover:text-customColorRed hover:text-customColorRed:hover mr-2"
              >
                <span className="text-[24px] font-bold">(54) 32112999 -</span>
              </Link>
              <Link
                href={process.env.NEXT_PUBLIC_INUSI_PHONE_2}
                className="text-customColorDarkGray hover:text-customColorRed hover:text-customColorRed:hover mr-2"
              >
                <span className="text-[24px] font-bold">(54) 999006729</span>
              </Link>
            </div>
          </div>
        </div>
        <div className="pb-10 lg:pb-20">
          <MapComponent />
        </div>
      </div>
    </div>
  );
}
