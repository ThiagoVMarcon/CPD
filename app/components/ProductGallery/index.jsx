"use client";

import { useState } from "react";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronLeft, faChevronRight } from "@fortawesome/free-solid-svg-icons";

export default function ProductGallery({ files, productName }) {
  const safeFiles = Array.isArray(files) ? files : [];
  const [mainImage, setMainImage] = useState(safeFiles[0] || null);

  const handlePrev = () => {
    if (!safeFiles.length || !mainImage) return;
    const currentIndex = safeFiles.findIndex((f) => f.fileUrl === mainImage.fileUrl);
    const prevIndex = (currentIndex - 1 + safeFiles.length) % safeFiles.length;
    setMainImage(safeFiles[prevIndex]);
  };

  const handleNext = () => {
    if (!safeFiles.length || !mainImage) return;
    const currentIndex = safeFiles.findIndex((f) => f.fileUrl === mainImage.fileUrl);
    const nextIndex = (currentIndex + 1) % safeFiles.length;
    setMainImage(safeFiles[nextIndex]);
  };

  if (!safeFiles.length) {
    return (
      <div className="w-full h-80 lg:h-[480px] flex items-center justify-center rounded-md bg-white text-customColorDarkGray/60">
        Sem imagem
      </div>
    );
  }

  return (
    <div>
      <div className="w-full h-80 lg:h-[480px] relative rounded-md bg-white">
        {mainImage && (
          <Image
            fill
            src={mainImage.fileUrl}
            alt={mainImage.fileDescription || productName}
            className="object-contain"
          />
        )}

        {safeFiles.length > 1 && (
          <>
            <button
              type="button"
              aria-label="Previous image"
              onClick={handlePrev}
              className="absolute left-2 top-1/2 -translate-y-1/2 z-10 bg-transparent text-customColorRed rounded-full p-2 drop-shadow-md"
            >
              <FontAwesomeIcon icon={faChevronLeft} className="h-6 w-6" />
            </button>
            <button
              type="button"
              aria-label="Next image"
              onClick={handleNext}
              className="absolute right-2 top-1/2 -translate-y-1/2 z-10 bg-transparent text-customColorRed rounded-full p-2 drop-shadow-md"
            >
              <FontAwesomeIcon icon={faChevronRight} className="h-6 w-6" />
            </button>
          </>
        )}
      </div>

      {safeFiles.length > 1 && (
        <div className="grid grid-cols-4 gap-3 mt-4">
          {safeFiles.map((file, index) => (
            <button
              type="button"
              key={index}
              className={`w-full h-20 relative rounded bg-white border ${
                mainImage?.fileUrl === file.fileUrl
                  ? "border-customColorRed"
                  : "border-transparent"
              }`}
              onClick={() => setMainImage(file)}
              aria-label={`Select image ${index + 1}`}
            >
              <Image
                fill
                src={file.fileUrl}
                alt={file.fileDescription || file.fileName || productName}
                className="object-contain"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}


