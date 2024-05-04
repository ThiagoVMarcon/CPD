import BannerCarousel from "./components/BannerCarousel";
import BestSellerProducts from "./components/BestSellerProducts";
import HighlightedProducts from "./components/HighlightedProducts";
import HomeFirstCTA from "./components/HomeFirstCTA";
import InfoBusiness from "./components/InfoBusiness";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col">
      <BannerCarousel />
      <div className="py-10 lg:py-20">
        <HomeFirstCTA />
      </div>
      <div className="px-4 lg:px-20 2xl:px-60 py-10 lg:py-20 bg-gradient-to-t from-[#F7F5DD] rounded-b-2xl">
        <HighlightedProducts />
      </div>
      <div className="px-4 lg:px-20 2xl:px-60 py-10 lg:py-20">
        <InfoBusiness />
      </div>
      <div className="py-10 lg:py-20 bg-gradient-to-t from-[#F7F5DD]">
        <BestSellerProducts />
      </div>
    </main>
  );
}
