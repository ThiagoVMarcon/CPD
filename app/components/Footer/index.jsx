import React from "react";
import Image from "next/image";

import logo from "../../../public/assets/logo2.png";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFacebook, faInstagram } from "@fortawesome/free-brands-svg-icons";

export default function Footer() {
  return (
    <div className="bg-customColorDarkGray rounded-t-2xl">
      <div className="px-4 lg:px-20 2xl:px-60 py-10 lg:py-20 2xl:py-24 flex flex-col lg:flex-row gap-10 justify-center lg:justify-between items-center">
        <div className="w-full lg:w-1/3 flex flex-col gap-8 items-center">
          <Link href="/">
            <Image
              src={logo.src}
              width={90}
              height={100}
              alt="Logotipo Inusi"
              className="rounded-[4px] hover:scale-105 transition duration-300"
            />
          </Link>
        </div>
        <div className="w-full lg:w-1/3">
          <Link
            className="flex flex-col gap-2 items-center lg:text-center"
            href="https://maps.app.goo.gl/RrNNArqwNF12Nocr8"
            target="_blank"
          >
            <h1 className="text-customColorWhite text-[18px]">
              Rua Ortelina Salvador Covolan
            </h1>
            <h1 className="text-customColorWhite text-[18px]">Mal. Floriano</h1>
            <h1 className="text-customColorWhite text-[18px]">
              Caxias do Sul - RS
            </h1>
          </Link>
        </div>
        <div className="w-full lg:w-1/3 flex flex-col gap-4 items-center">
          <h1 className="text-customColorWhite text-[18px]">
            Nos siga nas redes sociais!
          </h1>
          <div className="flex flex-row gap-6">
            <Link href={process.env.NEXT_PUBLIC_INUSI_FACEBOOK} target="_blank">
              <FontAwesomeIcon
                icon={faFacebook}
                className="text-customColorWhite hover:text-customColorRed text-[35px] transition duration-300"
              />
            </Link>
            <Link
              href={process.env.NEXT_PUBLIC_INUSI_INSTAGRAM}
              target="_blank"
            >
              <FontAwesomeIcon
                icon={faInstagram}
                className="text-customColorWhite hover:text-customColorRed text-[35px] transition duration-300"
              />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
