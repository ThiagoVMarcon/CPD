import React from "react";
import CoverPage from "../components/CoverPage";
import Image from "next/image";

import cover from "../../public/assets/cover2.jpg";
import image1 from "../../public/assets/fachada.png";
import image2 from "../../public/assets/inside.png";

export const metadata = {
  title: "Sobre nós | Inusi",
  description: "house party live",
};

export default function Page() {
  return (
    <div>
      <CoverPage cover={cover} />
      <div className="px-4 lg:px-20 2xl:px-60 py-10 lg:py-20 bg-gradient-to-t from-[#F7F5DD]">
        <div className="flex flex-col gap-8">
          <h1 className="text-customColorDarkGray text-[25px] lg:text-[40px] font-semibold w-fit">
            Sobre nós
          </h1>
          <div className="text-customColorDarkGray flex flex-col gap-8 text-[22px]">
            <h2>
              Com know-how de <strong>mais de 25 anos</strong> no segmento de
              injeção, moldes e produtos plásticos, a Eroplas busca
              constantemente{" "}
              <strong>
                novas tecnologias para produzir produtos de alta durabilidade e
                excelente acabamento
              </strong>
              , indispensáveis para a{" "}
              <strong>satisfação de nossos clientes</strong>.
            </h2>
            <h2>
              <strong>Criamos e desenvolvemos projetos especiais</strong>, todos
              ricamente elaborados e com grande grau de assertividade. Desta
              experiência e de uma{" "}
              <strong>
                necessidade crescente do mercado por produtos diferenciados mas
                de grande usabilidade nasceu a Inusi
              </strong>
              , marca própria focada em <strong>produtos criativos</strong>, de{" "}
              <strong>design diferenciado</strong> e como{" "}
              <strong>proposta e propósito da marca</strong>,{" "}
              <strong>inusitados</strong> e que se diferem do esperado.
            </h2>
            <h2>
              Um dos <strong>principais diferenciais da Inusi</strong> é a{" "}
              <strong>possibilidade de personalizar nossos produtos</strong> de
              acordo com a sua necessidade, desde a escolha das cores até a
              aplicação de logos.
            </h2>
          </div>
        </div>
        <div className="flex flex-col md:flex-row gap-10 mt-20 items-center justify-center">
          <Image
            src={image1}
            alt="Image 1"
            className="rounded-lg w-full md:w-1/2 md:h-[400px] lg:h-[550px] 2xl:h-[590px]"
          />
          <Image
            src={image2}
            alt="Image 2"
            className="rounded-lg w-full md:w-1/2 md:h-[400px] lg:h-[550px] 2xl:h-[590px]"
          />
        </div>
      </div>
    </div>
  );
}
