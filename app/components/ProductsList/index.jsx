"use client";

import React, { useState } from "react";
import ReactPaginate from "react-paginate";
import { Card, TextInput, Select } from "flowbite-react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleLeft, faAngleRight } from "@fortawesome/free-solid-svg-icons";
import ProductDetailsModal from "../ProductDetailsModal";
import Image from "next/image";

const productTypeMapping = {
  champanheira: "Champanheira",
  taca: "Taça",
  copo: "Copo",
  acessorio: "Acessório",
};

export default function ProductsContainer({ collectionDetails }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [currentPage, setCurrentPage] = useState(0);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const itemsPerPage = 12;

  const filteredProducts = collectionDetails.filter((product) => {
    const matchesName = product.nome
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesCategory =
      categoryFilter === "" || product.categoriaproduto === categoryFilter;
    return matchesName && matchesCategory;
  });

  const offset = currentPage * itemsPerPage;
  const currentProducts = filteredProducts.slice(offset, offset + itemsPerPage);
  const pageCount = Math.ceil(filteredProducts.length / itemsPerPage);

  const handlePageClick = ({ selected }) => {
    setCurrentPage(selected);
  };

  const handleCardClick = (product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedProduct(null);
  };

  return (
    <div className="container mx-auto p-4">
      <div className="mb-4 flex flex-col w-full md:w-[49%] gap-4 border-2 border-customColorDarkGray/10 px-10 py-6 rounded-lg">
        <h1 className="text-customColorDarkGray font-bold text-xl 2xl:text-xl text-center md:text-start">
          Filtre os produtos pelo seu nome ou categoria!
        </h1>
        <div className="flex flex-col md:flex-row gap-4">
          <TextInput
            type="text"
            placeholder="Buscar por nome"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="focus:ring-[#BA1F49] focus:border-[#BA1F49]"
          />
          <Select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="focus:ring-[#BA1F49] focus:border-[#BA1F49]"
          >
            <option value="">Todas as categorias</option>
            {Array.from(
              new Set(
                collectionDetails.map((product) => product.categoriaproduto)
              )
            )
              .filter((category) => category)
              .map((category) => (
                <option key={category} value={category}>
                  {productTypeMapping[category] || category}
                </option>
              ))}
          </Select>
        </div>
      </div>

      <div id="container-products">
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {currentProducts.map((product) => (
              <Card
                key={product.id}
                className="flex flex-col items-center cursor-pointer hover:border-customColorRed hover:scale-105 transition duration-300 hover:shadow-xl"
                onClick={() => handleCardClick(product)}
              >
                <div className="w-full h-48 relative">
                  <Image
                    fill
                    src={product.files[0]?.fileUrl}
                    alt={product.files[0]?.fileDescription || product.nome}
                    className="object-contain"
                  />
                </div>
                <h3 className="text-lg font-bold mt-2 text-center">
                  {product.nome}
                </h3>
              </Card>
            ))}
          </div>
        ) : (
          <p className="text-center text-customColorDarkGray text-[30px] font-bold py-28">
            Não foi encontrado nenhum produto com o termo pesquisado.
          </p>
        )}
      </div>

      {filteredProducts.length > 0 && (
        <ReactPaginate
          breakLabel={"..."}
          pageCount={pageCount}
          marginPagesDisplayed={2}
          pageRangeDisplayed={3}
          onPageChange={handlePageClick}
          containerClassName={"pagination"}
          activeClassName={
            "active text-white px-2 font-bold bg-customColorRed rounded-full"
          }
          previousLabel={<FontAwesomeIcon icon={faAngleLeft} color="#333333" />}
          nextLabel={<FontAwesomeIcon icon={faAngleRight} color="#333333" />}
          className="flex justify-center w-full gap-[25px] text-customColorRed font-semibold mt-10"
        />
      )}

      {selectedProduct && (
        <ProductDetailsModal
          show={isModalOpen}
          onClose={closeModal}
          product={selectedProduct}
        />
      )}
    </div>
  );
}
