import React from "react";
import Link from "next/link";

export default function HeaderLayout() {
  return (
    <div className="w-full h-[30px] bg-customColorDarkGray flex flex-row items-center">
      <h1 className="text-white px-4 lg:px-20 2xl:px-60 w-full text-[13px] flex flex-row justify-end gap-1">
        baixe nosso catálogo{" "}
        <Link
          href="http://www.inusi.com.br/download/#p=1"
          download
          target="_blank"
          className="hover:text-[#F7F5DD] hover:scale-105 transition duration-75"
        >
          aqui
        </Link>
      </h1>
    </div>
  );
}
