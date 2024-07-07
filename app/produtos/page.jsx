import React from "react";
import CoverPage from "../components/CoverPage";
import cover from "../../public/assets/cover2.jpg";

export const metadata = {
  title: "Produtos | Inusi",
  description: "house party live",
};

export default function ProductsPage() {
  return (
    <div>
      <CoverPage cover={cover} />
      <div className="px-4 lg:px-20 2xl:px-60 py-10 bg-gradient-to-t from-[#F7F5DD]">
        <div className="w-full md:w-1/2 m-auto">
          <iframe
            src="https://drive.google.com/file/d/1k0FDWB5gPY3_MvpauuEt2wl0tfYI8Njl/preview"
            className="w-full h-[calc(100vh-211px)]"
            allow="autoplay"
          ></iframe>
        </div>
      </div>
    </div>
  );
}
