import { faCloudArrowDown } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";

export default function Catalog() {
  return (
    <div className="fixed bottom-[2rem] left-[1rem] z-20">
      <a
        href={process.env.NEXT_PUBLIC_INUSI_CATALOG}
        className="bg-customColorRed text-customColorWhite font-semibold border-2 border-customColorRed rounded-lg px-6 py-1 hover:bg-customColorWhite hover:text-customColorDarkGray hover:border-customColorDarkGray transition duration-300 text-[14px] group"
      >
        <FontAwesomeIcon
          icon={faCloudArrowDown}
          className="text-[14px] text-customColorWhite group-hover:text-customColorDarkGray transition duration-300 mr-2"
        />{" "}
        Baixar catálogo
      </a>
    </div>
  );
}
