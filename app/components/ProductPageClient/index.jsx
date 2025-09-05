"use client";

import { useState } from "react";
import ProductGallery from "@/app/components/ProductGallery";
import CoverPage from "@/app/components/CoverPage";
import Image from "next/image"; // Importe Image se for necessário para CoverPage ou outros componentes internos
import cover from "@/public/assets/cover2.jpg";
import { notFound } from "next/navigation";

export default function ProductPageClient({ product }) {
  const [currentFileIndex, setCurrentFileIndex] = useState(0);

  if (!product) return notFound();

  const currentFile = product.files?.[currentFileIndex];

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div>
          <ProductGallery
            files={product.files}
            productName={product.nome}
            currentFileIndex={currentFileIndex}
            setCurrentFileIndex={setCurrentFileIndex}
          />
        </div>

        <div className="w-full">
          <h1 className="text-2xl lg:text-4xl font-bold text-customColorDarkGray mb-4">
            {product.nome}
          </h1>
          {product.descricao && (
            <p className="text-customColorDarkGray mb-6">{product.descricao}</p>
          )}
          {currentFile && (
            <div>
              <h2 className="text-2xl font-semibold text-customColorDarkGray mb-4">
                Especificações
              </h2>
              <ul className="list-disc pl-5">
                <li key={currentFileIndex} className="mb-3">
                  <span className="font-semibold text-lg mr-2">{currentFile.fileName}:</span>
                  {Array.isArray(currentFile.fileTags) ? (
                    <>
                      <span className="text-lg">{currentFile.fileTags[0]}</span>
                      <span className="mx-1">-</span>
                      <span className="font-bold text-lg">{currentFile.fileTags[1]}</span>{" "}
                    </>
                  ) : null}
                  <span className="text-base">{currentFile.fileDescription}</span>
                </li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
