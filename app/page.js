import getItems from "@/services/directus-cms/getItems";
import BannerCarousel from "./components/BannerCarousel";
import BestSellerProducts from "./components/BestSellerProducts";
import HighlightedProducts from "./components/HighlightedProducts";
import HomeFirstCTA from "./components/HomeFirstCTA";
import CustomizableProducts from "./components/CustomizableProducts";
import processItems from "@/services/directus-cms/processItems";
import Image from "next/image";
import logo from "../public/assets/logo2.png";

export async function generateMetadata() {
  return {
    title: "Início | Inusi",
    description: "house party live",
    alternates: {
      canonical: process.env.SITE_URL,
    },
    openGraph: {
      title: "Inusi",
      description: "house party live",
      url: process.env.SITE_URL,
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

export default async function Home() {
  // const keys = ["destaque", "personalizaveis", "favoritos"];
  // const items = await getItems({
  //   fields: ["*", "files.directus_files_id.*"],
  //   key: keys,
  // });

  // const [
  //   highlightedProductsImages,
  //   customizableProductsImages,
  // ] = await Promise.all([
  //   processItems("destaque", items),
  //   processItems("personalizaveis", items),
  // ]);

  return (
    <main className="flex min-h-screen flex-col">
      <BannerCarousel />
      <div className="py-10 lg:py-20">
        <HomeFirstCTA />
      </div>
      {/* {highlightedProductsImages && (
        <div className="px-4 lg:px-20 2xl:px-60 py-10 lg:py-20 bg-gradient-to-t from-[#F7F5DD] rounded-b-2xl">
          <HighlightedProducts highlightedProductsImages={highlightedProductsImages} />
        </div>
      )} */}
      <div className="px-4 lg:px-20 2xl:px-60 py-10 lg:py-20 bg-gradient-to-t from-[#F7F5DD] rounded-b-2xl">
        <HighlightedProducts />
      </div>
      {/* {customizableProductsImages && (
        <div className="px-4 lg:px-20 2xl:px-60 py-10 lg:py-20">
          <CustomizableProducts customizableProductsImages={customizableProductsImages} />
        </div>
      )} */}
      <div className="px-4 lg:px-20 2xl:px-60 py-10 lg:py-20">
        <CustomizableProducts />
      </div>
      <div className="py-10 lg:py-20 bg-gradient-to-t from-[#F7F5DD]">
        <BestSellerProducts />
      </div>
    </main>
  );
}
