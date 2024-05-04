import Link from "next/link";
import React from "react";

export default function ContactPage() {
  return (
    <div className="flex flex-col">
      <div className="px-4 lg:px-20 2xl:px-60">
        <h1 className="text-[35px] lg:text-[40px] xl:text-[50px] text-customColorDarkGray font-extrabold">
          Entre em contato conosco!
        </h1>
        <h1 className="text-[25px] lg:text-[30px] text-customColorDarkGray font-extrabold">
          Estamos disponíveis para responder às suas perguntas e fornecer assistência pelos seguintes meios:
        </h1>
      </div>
      <div className="px-4 lg:px-20 2xl:px-60 py-10 lg:py-20">
        <div className="flex flex-col items-center"> {}
          <h2 className="text-xl text-customColorDarkGray font-extrabold mb-4">E-mail:</h2>
          <Link href={process.env.NEXT_PUBLIC_INUSI_EMAIL} className="text-blue-500 hover:text-customColorRed hover:text-customColorRed:hover mb-4">
            <span className="text-xl font-bold">vendas@inusi.com.br</span>
          </Link>
          
          <h2 className="text-xl text-customColorDarkGray font-extrabold mb-4">Telefones:</h2>
          <div className="mb-4">
            <span className="text-xl font-bold">(54) 32112999</span>
            <span className="text-xl font-bold"> - </span>
            <span className="text-xl font-bold">(54) 999006729</span>
          </div>
          
          <h2 className="bg-customColorRed text-customColorWhite px-2">Redes Sociais:</h2>
          <div className="mb-4">
            <Link href={process.env.NEXT_PUBLIC_INUSI_FACEBOOK}>
              <span className="text-xl font-bold">Facebook</span>
            </Link>
            <Link href={process.env.NEXT_PUBLIC_INUSI_INSTAGRAM} className="text-blue-500 hover:text-customColorRed hover:text-customColorRed:hover">
              <span className="text-xl font-bold">Instagram</span>
            </Link>
          </div>
        </div>
      </div>
      {}
      {/* <div className="px-4 lg:px-20 2xl:px-60 py-10 lg:py-20">
        <iframe
          title="Mapa da Empresa"
          width="100%"
          height="400"
          frameBorder="0"
          style={{ border: 0 }}
          src={`https://www.google.com/maps/embed/v1/place?key=YOUR_API_KEY&q=Localização+da+Sua+Empresa`}
          allowFullScreen
        />
      </div> */}
    </div>
  );
}
