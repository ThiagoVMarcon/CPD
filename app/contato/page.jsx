import React from "react";
import Link from "next/link";
import MapComponent from "../components/MapComponent";
import CoverPage from "../components/CoverPage";
import cover from "../../public/assets/cover2.jpg";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope, faPhoneSquare } from "@fortawesome/free-solid-svg-icons";
import logo from "../../public/assets/logo2.png";

export async function generateMetadata() {
  return {
    title: "Contato | Inusi",
    description: "house party live",
    alternates: {
      canonical: `${process.env.SITE_URL}/contato`,
    },
    metadataBase: new URL(process.env.SITE_URL),
    openGraph: {
      title: "Inusi",
      description: "house party live",
      url: `${process.env.SITE_URL}/contato`,
      siteName: "Inusi",
      images: logo.src,
      type: "website",
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
      },
    },
  };
}

export default function ContactPage() {
  return (
    <div className="bg-gradient-to-t from-[#F7F5DD]">
      <div>
        <CoverPage cover={cover} />
      </div>
      <div className="w-full flex flex-col">
        <div className="px-4 lg:px-20 2xl:px-60 py-10 lg:py-20 flex flex-col gap-20">
          <div className="">
            <h1 className="text-[30px] lg:text-[40px] xl:text-[35px] text-customColorDarkGray font-bold text-center">
              Estamos disponíveis para responder às suas perguntas e fornecer
              assistência pelos seguintes meios:
            </h1>
          </div>
          <div className="bg-[#D4D4D4]/50 shadow-xl border-b-4 border-customColorRed py-8 px-12 md:px-20 lg:py-16 lg:px-40 rounded-md flex flex-col justify-between m-auto items-start gap-8 xl:gap-14">
            <div className="flex flex-row gap-6 xl:gap-10 items-center">
              <FontAwesomeIcon
                icon={faEnvelope}
                className="text-customColorRed text-[30px] xl:text-[45px] w-[50px]"
              />
              <h1 className="font-semibold text-[18px] xl:text-[24px] hover:scale-105 transition duration-300">
                <Link href={`mailto:${process.env.NEXT_PUBLIC_INUSI_EMAIL}`}>
                  {process.env.NEXT_PUBLIC_INUSI_EMAIL}
                </Link>
              </h1>
            </div>
            <div className="flex flex-row gap-6 xl:gap-10 items-center">
              <FontAwesomeIcon
                icon={faPhoneSquare}
                className="text-customColorRed text-[30px] xl:text-[45px] w-[50px]"
              />
              <h1 className="font-semibold text-[18px] xl:text-[24px] hover:scale-105 transition duration-300">
                <Link href={`tel:${process.env.NEXT_PUBLIC_INUSI_PHONE_2}`}>
                  {process.env.NEXT_PUBLIC_INUSI_PHONE_TEXT_2}
                </Link>
              </h1>
            </div>
            <div className="flex flex-row gap-6 xl:gap-10 items-center">
              <FontAwesomeIcon
                icon={faPhoneSquare}
                className="text-customColorRed text-[30px] xl:text-[45px] w-[50px]"
              />
              <h1 className="font-semibold text-[18px] xl:text-[24px] hover:scale-105 transition duration-300">
                <Link href={`tel:${process.env.NEXT_PUBLIC_INUSI_PHONE_1}`}>
                  {process.env.NEXT_PUBLIC_INUSI_PHONE_TEXT_1}
                </Link>
              </h1>
            </div>
          </div>
          {/* <div className="px-4 lg:px-20 2xl:px-60 flex justify-start">
            <div className="flex flex-col gap-10">
              <div className="flex flex-col">
                <h2 className="text-customColorDarkGray text-[20px] lg:text-[30px] font-bold w-fit">
                  Entre em contato pelo nosso email
                </h2>
                <Link
                  href={`mailto:${process.env.NEXT_PUBLIC_INUSI_EMAIL}`}
                  className="text-customColorDarkGray hover:text-customColorRed"
                >
                  <span className="text-[18px] lg:text-[22px] font-semibold">
                    vendas@inusi.com.br
                  </span>
                </Link>
              </div>
              <div>
                <h2 className="text-customColorDarkGray text-[20px] lg:text-[35px] font-bold w-fit">
                  Ou pelos telefones
                </h2>
                <div className="flex flex-col gap-2 items-start">
                  <Link
                    href={`tel:${process.env.NEXT_PUBLIC_INUSI_PHONE_1}`}
                    className="text-customColorDarkGray hover:text-customColorRed"
                  >
                    <span className="text-[18px] lg:text-[25px] font-semibold">
                      (54) 32112999
                    </span>
                  </Link>
                  <Link
                    href={`tel:${process.env.NEXT_PUBLIC_INUSI_PHONE_2}`}
                    className="text-customColorDarkGray hover:text-customColorRed"
                  >
                    <span className="text-[18px] lg:text-[25px] font-semibold">
                      (54) 999006729
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </div> */}
        </div>
        <div className="pb-10 lg:pb-20">
          <MapComponent />
        </div>
      </div>
    </div>
  );
}
