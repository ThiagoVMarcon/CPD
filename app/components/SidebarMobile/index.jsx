"use client";

import React, { useState } from "react";
import {
  faBars,
  faChevronDown,
  faChevronUp,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Button } from "flowbite-react";
import Link from "next/link";
import { faFacebook, faInstagram } from "@fortawesome/free-brands-svg-icons";

export default function SidebarMobile() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [collapsableOpen, setCollapsableOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const toggleCollapsable = (items) => {
    setCollapsableOpen(!collapsableOpen);
    setDropdownItems(items);
  };

  return (
    <div className="relative h-full z-50">
      <div className="fixed top-7 right-4">
        <FontAwesomeIcon
          className="text-customColorRed"
          icon={faBars}
          size="2x"
          onClick={toggleSidebar}
        />
      </div>
      <div
        className={`fixed top-0 right-0 h-full w-[70%] bg-white border-[1px] border-l-customColorRed rounded-l-xl transition-transform transform ${
          sidebarOpen
            ? "translate-x-0 transition duration-300"
            : "transition duration-300 translate-x-full"
        }`}
      >
        <div className="p-2 text-end">
          <FontAwesomeIcon
            icon={faXmark}
            size="1x"
            color="black"
            onClick={toggleSidebar}
          />
        </div>

        <div className="px-4 flex flex-col gap-3">
          <Link
            aria-label="link-para-página-quem-somos"
            href="/quem-somos"
            onClick={toggleSidebar}
          >
            <p className="text-black font-semibold text-[18px]">Quem somos</p>
          </Link>
          <Link
            aria-label="link-para-página-produtos"
            href="https://www.pucrs.br/produtos"
            onClick={toggleSidebar}
          >
            <p className="text-black font-semibold text-[18px]">Produtos</p>
          </Link>
          <Link
            aria-label="link-para-página-contato"
            href="/contato"
            onClick={toggleSidebar}
          >
            <p className="text-black font-semibold text-[18px]">Contato</p>
          </Link>
        </div>

        <div className="w-[90%] h-[1px] bg-customColorRed opacity-50 my-4 m-auto" />

        <div className="px-4 flex flex-row gap-6">
          <Link href={process.env.NEXT_PUBLIC_INUSI_FACEBOOK} target="_blank">
            <FontAwesomeIcon
              icon={faFacebook}
              className="text-customColorRed hover:text-customColorDarkGray transition duration-300 text-[40px] hover:scale-105"
            />
          </Link>
          <Link href={process.env.NEXT_PUBLIC_INUSI_INSTAGRAM} target="_blank">
            <FontAwesomeIcon
              icon={faInstagram}
              className="text-customColorRed hover:text-customColorDarkGray transition duration-300 text-[40px] hover:scale-105"
            />
          </Link>
        </div>
      </div>
    </div>
  );
}
