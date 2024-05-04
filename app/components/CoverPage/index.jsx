import React from "react";
import Image from "next/image";

export default function CoverPage({ cover }) {
  return (
    <div className="w-full h-[150px] lg:h-[300px] bg-customColorDarkGray z-30 relative">
      <Image
        quality={100}
        src={cover.src}
        fill
        className="w-full object-cover blur-sm opacity-80 brightness-50"
        alt="Capa"
      />
    </div>
  );
}
