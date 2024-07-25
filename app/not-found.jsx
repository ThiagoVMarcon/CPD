import { faBug, faCircleExclamation } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import React from "react";

export const metadata = {
  title: "Oops! | Inusi",
  description: "Página não encontrada",
};

export default function NotFound() {
  return (
    <div className="w-full h-screen bg-customColorBlack text-customColorWhite flex flex-col gap-4 items-center justify-center">
      <FontAwesomeIcon
        icon={faBug}
        className="text-[50px] text-customColorRed"
      />
      <div className="text-[40px] font-bold">Página não encontrada!</div>
      <div className="text-[30px] font-bold text-center">
        Mas não se preocupe, retorne para nossa página inicial
        <br />e continue desfrutando do nosso site &#129321;
      </div>
      <Link
        href="/"
        className="bg-customColorWhite text-customColorBlack hover:bg-customColorRed hover:text-customColorWhite transition duration-300 text-[20px] font-bold px-10 py-2 rounded-lg mt-10"
      >
        Retornar para página inicial
      </Link>
    </div>
  );
}
