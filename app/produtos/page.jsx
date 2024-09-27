import React from "react";
import CoverPage from "../components/CoverPage";
import cover from "../../public/assets/cover2.jpg";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCloudArrowDown } from "@fortawesome/free-solid-svg-icons";
import logo from "../../public/assets/logo2.png";
import getItemsCollection from "@/services/directus-cms/getItemsCollection";
import ProductsContainer from "../components/ProductsList";

export async function generateMetadata() {
  return {
    title: "Produtos | Inusi",
    description: "house party live",
    alternates: {
      canonical: `${process.env.SITE_URL}/produtos`,
    },
    metadataBase: new URL(process.env.SITE_URL),
    openGraph: {
      title: "Inusi",
      description: "house party live",
      url: `${process.env.SITE_URL}/produtos`,
      siteName: "Inusi",
      images: logo.src,
      type: "website",
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
      },
    },
  };
}

export default async function ProductsPage() {
  const collectionDetails = await getItemsCollection({
    fields: ["*", "files.directus_files_id.*"],
    collectionName: process.env.DIRECTUS_SITE_COLLECTION,
  });

  const filteredCollectionDetails = collectionDetails.filter(
    (item) =>
      item.tipoproduto !== "destaque" &&
      item.tipoproduto !== "favorito" &&
      item.tipoproduto !== "personalizavel" &&
      item.tipoproduto !== "lancamento"
  );

  return (
    <div>
      <CoverPage cover={cover} />
      <div className="px-4 lg:px-20 2xl:px-60 py-10 bg-gradient-to-t from-[#F7F5DD]">
        {collectionDetails && (
          <ProductsContainer collectionDetails={filteredCollectionDetails} />
        )}
        <div className="w-full flex items-center justify-center pt-10">
          <a
            href="https://drive.google.com/uc?export=download&id=1k0FDWB5gPY3_MvpauuEt2wl0tfYI8Njl"
            className="bg-customColorRed text-customColorWhite w-fit font-semibold border-2 border-customColorRed rounded-lg px-10 py-2 hover:bg-customColorWhite hover:text-customColorDarkGray hover:border-customColorDarkGray transition duration-300 text-[18px] group"
          >
            <FontAwesomeIcon
              icon={faCloudArrowDown}
              className="text-[18px] text-customColorWhite group-hover:text-customColorDarkGray transition duration-300 mr-2"
            />{" "}
            Baixar catálogo
          </a>
        </div>
      </div>
    </div>
  );
}
