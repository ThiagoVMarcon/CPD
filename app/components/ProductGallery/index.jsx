"use client";

import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronLeft, faChevronRight } from "@fortawesome/free-solid-svg-icons";

export default function ProductGallery({
  files,
  productName,
  currentFileIndex,
  setCurrentFileIndex,
}) {
  const safeFiles = Array.isArray(files) ? files : [];
  const mainImage = safeFiles[currentFileIndex] || null;

  const handlePrev = () => {
    if (!safeFiles.length) return;
    const prevIndex = (currentFileIndex - 1 + safeFiles.length) % safeFiles.length;
    setCurrentFileIndex(prevIndex);
  };

  const handleNext = () => {
    if (!safeFiles.length) return;
    const nextIndex = (currentFileIndex + 1) % safeFiles.length;
    setCurrentFileIndex(nextIndex);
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
                index === currentFileIndex
                  ? "border-customColorRed"
                  : "border-transparent"
              }`}
              onClick={() => setCurrentFileIndex(index)}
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


