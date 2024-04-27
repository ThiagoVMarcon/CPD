"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import logo from "../../../public/assets/logo2.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFacebook, faInstagram } from "@fortawesome/free-brands-svg-icons";
import SidebarMobile from "../SidebarMobile";

export default function Navbar() {
  const [isMobile, setIsMobile] = useState(false);

  const handleResize = () => {
    setIsMobile(window.innerWidth < 768);
  };

  useEffect(() => {
    window.addEventListener("resize", handleResize);
    handleResize();
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      {isMobile ? (
        <div className="w-full">
          <Link aria-label="botao-voltar-para-a-pagina-inicial" href="/">
            <div className="w-fit h-full px-4 py-4">
              <Image width={50} height={50} src={logo} alt="Logotipo Inusi" />
            </div>
          </Link>
          <SidebarMobile />
        </div>
      ) : (
        <div className="w-full flex flex-row justify-between items-center px-4 lg:px-20 2xl:px-60 py-6">
          <div>
            <Link href="/">
              <Image src={logo} alt="Logotipo Inusi" width={80} height={40} />
            </Link>
          </div>
          <div className="flex flex-row gap-10">
            <Link
              href="/quem-somos"
              className="text-[19px] text-customColorDarkGray hover:text-customColorRed transition duration-300 font-semibold hover:scale-105"
            >
              Quem somos
            </Link>
            <Link
              href="/produtos"
              className="text-[19px] text-customColorDarkGray hover:text-customColorRed transition duration-300 font-semibold hover:scale-105"
            >
              Produtos
            </Link>
            <Link
              href="/contato"
              className="text-[19px] text-customColorDarkGray hover:text-customColorRed transition duration-300 font-semibold hover:scale-105"
            >
              Contato
            </Link>
          </div>
          <div className="flex flex-row items-center gap-5">
            <Link href={process.env.NEXT_PUBLIC_INUSI_FACEBOOK} target="_blank">
              <FontAwesomeIcon
                icon={faFacebook}
                className="text-customColorRed hover:text-customColorDarkGray transition duration-300 text-[30px] hover:scale-105"
              />
            </Link>
            <Link
              href={process.env.NEXT_PUBLIC_INUSI_INSTAGRAM}
              target="_blank"
            >
              <FontAwesomeIcon
                icon={faInstagram}
                className="text-customColorRed hover:text-customColorDarkGray transition duration-300 text-[30px] hover:scale-105"
              />
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
