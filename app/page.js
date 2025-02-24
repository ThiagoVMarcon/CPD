import BannerCarousel from "./components/BannerCarousel";
import BestSellerProducts from "./components/BestSellerProducts";
import HighlightedProducts from "./components/HighlightedProducts";
import HomeFirstCTA from "./components/HomeFirstCTA";
import CustomizableProducts from "./components/CustomizableProducts";
import logo from "../public/assets/logo2.png";
import getItemsCollection from "@/services/directus-cms/getItemsCollection";
import ReleasedProducts from "./components/ReleasedProducts";

export async function generateMetadata() {
  return {
    title: "Início | Inusi",
    description: "house party live",
    alternates: {
      canonical: process.env.SITE_URL,
    },
    metadataBase: new URL(process.env.SITE_URL),
    openGraph: {
      title: "Início | Inusi",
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
  const collectionDetails = await getItemsCollection({
    fields: ["*", "files.directus_files_id.*"],
    collectionName: process.env.DIRECTUS_SITE_COLLECTION,
  });

  const highlightedProducts = collectionDetails.filter(
    (item) => item.tipoproduto === "destaque"
  );
  const customizableProducts = collectionDetails.filter(
    (item) => item.tipoproduto === "personalizavel"
  );
  const bestSellerProducts = collectionDetails.filter(
    (item) => item.tipoproduto === "favorito"
  );

  const releasedProducts = collectionDetails.filter(
    (item) => item.tipoproduto === "lancamento"
  );

  return (
    <main className="flex min-h-screen flex-col">
      <BannerCarousel />
      <div className="py-10 lg:py-20">
        <HomeFirstCTA />
      </div>
      {bestSellerProducts && (
        <div className="py-10 lg:py-20 bg-gradient-to-b from-[#F7F5DD]">
          <BestSellerProducts bestSellerProducts={bestSellerProducts} />
        </div>
      )}
      {releasedProducts && (
        <div className="py-10 lg:py-20">
          <ReleasedProducts releasedProducts={releasedProducts} />
        </div>
      )}
      {customizableProducts && (
        <div className="px-4 lg:px-20 2xl:px-60 py-10 lg:py-20">
          <CustomizableProducts customizableProducts={customizableProducts} />
        </div>
      )}
      {highlightedProducts && (
        <div className="px-4 lg:px-20 2xl:px-60 py-10 lg:py-20 bg-gradient-to-t from-[#F7F5DD] rounded-b-2xl">
          <HighlightedProducts highlightedProducts={highlightedProducts} />
        </div>
      )}
    </main>
  );
}
