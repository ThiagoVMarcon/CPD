import BannerCarousel from "./components/BannerCarousel";
import BestSellerProducts from "./components/BestSellerProducts";
import HighlightedProducts from "./components/HighlightedProducts";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col">
      <BannerCarousel />
      <div className="px-4 lg:px-20 2xl:px-60 py-10 lg:py-20 bg-gradient-to-t from-[#F7F5DD]">
        <HighlightedProducts />
      </div>
      <div className="px-4 lg:px-20 2xl:px-60 py-10 lg:py-20">
        <BestSellerProducts />
      </div>
    </main>
  );
}
