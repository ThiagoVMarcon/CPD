"use client";

import React, { useState } from "react";
import { Modal, Button } from "flowbite-react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMagnifyingGlassPlus } from "@fortawesome/free-solid-svg-icons";
import Image from "next/image";

function ProductDetailsModal({ show, onClose, product }) {
  const [mainImage, setMainImage] = useState(product.files[0]);
  const [thumbnails, setThumbnails] = useState(product.files.slice(1));
  const [showLargeImage, setShowLargeImage] = useState(false);

  const handleThumbnailClick = (clickedImage) => {
    const newThumbnails = [
      mainImage,
      ...thumbnails.filter((file) => file.fileUrl !== clickedImage.fileUrl),
    ];
    setMainImage(clickedImage);
    setThumbnails(newThumbnails);
  };

  const handleImageClick = () => {
    setShowLargeImage(true);
  };

  const handleCloseLargeImage = () => {
    setShowLargeImage(false);
  };

  const headerTheme = {
    root: {
      base: "fixed inset-x-0 top-0 z-50 h-screen overflow-y-auto overflow-x-hidden md:inset-0 md:h-full",
      show: {
        on: "flex bg-gray-900 bg-opacity-50 dark:bg-opacity-80",
        off: "hidden",
      },
      sizes: {
        sm: "max-w-sm",
        md: "max-w-md",
        lg: "max-w-lg",
        xl: "max-w-xl",
        "2xl": "max-w-2xl",
        "3xl": "max-w-3xl",
        "4xl": "max-w-4xl",
        "5xl": "max-w-5xl",
        "6xl": "max-w-6xl",
        "7xl": "max-w-7xl",
      },
      positions: {
        "top-left": "items-start justify-start",
        "top-center": "items-start justify-center",
        "top-right": "items-start justify-end",
        "center-left": "items-center justify-start",
        center: "items-center justify-center",
        "center-right": "items-center justify-end",
        "bottom-right": "items-end justify-end",
        "bottom-center": "items-end justify-center",
        "bottom-left": "items-end justify-start",
      },
    },
    content: {
      base: "relative h-full w-full p-4 md:h-auto",
      inner:
        "relative flex max-h-[90dvh] flex-col rounded-lg bg-white shadow dark:bg-gray-700",
    },
    body: {
      base: "flex-1 overflow-auto p-6",
      popup: "pt-0",
    },
    header: {
      base: "flex items-start justify-between rounded-t border-b p-5 dark:border-gray-600 bg-customColorRed",
      popup: "border-b-0 p-2",
      title: "text-xl font-bold text-customColorWhite dark:text-white",
      close: {
        base: "ml-auto inline-flex items-center rounded-lg bg-transparent p-1.5 text-sm text-customColorWhite hover:bg-gray-200 hover:text-gray-900 dark:hover:bg-gray-600 dark:hover:text-white",
        icon: "h-5 w-5",
      },
    },
  };

  const largeImageTheme = {
    root: {
      base: "fixed inset-x-0 top-0 z-50 h-screen overflow-y-auto overflow-x-hidden md:inset-0 md:h-full",
      show: {
        on: "flex bg-gray-900 bg-opacity-50 dark:bg-opacity-80",
        off: "hidden",
      },
    },
    content: {
      base: "relative h-full w-full p-4 md:h-auto",
      inner:
        "relative flex max-h-[90dvh] flex-col rounded-lg bg-white shadow dark:bg-gray-700",
    },
    body: {
      base: "flex-1 overflow-auto p-6",
    },
    header: {
      base: "flex items-start justify-between rounded-t border-b p-5 dark:border-gray-600 bg-customColorRed",
      title: "text-xl font-bold text-customColorWhite dark:text-white",
      close: {
        base: "ml-auto inline-flex items-center rounded-lg bg-transparent p-1.5 text-sm text-customColorWhite hover:bg-gray-200 hover:text-gray-900 dark:hover:bg-gray-600 dark:hover:text-white",
        icon: "h-5 w-5",
      },
    },
  };

  return (
    <>
      <Modal show={show} onClose={onClose} size="xl" theme={headerTheme}>
        <Modal.Header>{product.nome}</Modal.Header>
        <Modal.Body>
          <div className="flex flex-col gap-6">
            <div className="w-full">
              <div className="w-full h-48 mb-4 relative ">
                <Image
                  fill
                  src={mainImage.fileUrl}
                  alt={mainImage.fileDescription || product.nome}
                  className="object-contain cursor-pointer"
                  onClick={handleImageClick}
                />
              </div>
              <div className="text-xs text-end pb-4 flex flex-row gap-2 items-center justify-end text-customColorDarkGray/80">
                <span>Clique na imagem para ampliar</span>
                <FontAwesomeIcon
                  icon={faMagnifyingGlassPlus}
                  size="md"
                  className="text-customColorDarkGray/70"
                />
              </div>
              <div className="grid grid-cols-4 gap-2">
                {thumbnails.map((file, index) => (
                  <div key={index} className="w-full h-16 relative">
                    <Image
                      fill
                      src={file.fileUrl}
                      alt={file.fileDescription || file.fileName}
                      className="object-contain cursor-pointer"
                      onClick={() => handleThumbnailClick(file)}
                    />
                  </div>
                ))}
              </div>
            </div>
            <div className="w-full pl-4">
              <h3 className="text-xl font-semibold mb-2">{product.nome}</h3>
              <p className="mb-2">{product.descricao}</p>
              <ul>
                {product.files.map((file, index) => (
                  <li key={index} className="mb-2">
                    <span className="font-semibold mr-2">{file.fileName}:</span>
                    <span>{file.fileTags[0]}</span>
                    <span className="mx-1">-</span>
                    <span className="font-semibold">{file.fileTags[1]}</span>
                    {file.fileDescription}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Modal.Body>
      </Modal>

      <Modal
        show={showLargeImage}
        onClose={handleCloseLargeImage}
        size="5xl"
        theme={largeImageTheme}
      >
        <Modal.Header>
          <Button onClick={handleCloseLargeImage} className="ml-auto">
            Fechar
          </Button>
        </Modal.Header>
        <Modal.Body>
          <div className="flex justify-center">
            <Image
              width={300}
              height={600}
              src={mainImage.fileUrl}
              alt={mainImage.fileDescription || product.nome}
              className="max-w-full max-h-[80vh] object-contain"
            />
          </div>
        </Modal.Body>
      </Modal>
    </>
  );
}

export default ProductDetailsModal;
