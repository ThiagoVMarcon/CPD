import Image from "next/image";
import { notFound } from "next/navigation";
import getItemByKey from "@/services/directus-cms/getItemByKey";
import ProductPageClient from "@/app/components/ProductPageClient";
import CoverPage from "@/app/components/CoverPage";
import cover from "@/public/assets/cover2.jpg";

export default async function ProductPage({ params }) {
  let product;
  try {
    const normalized = params.id.replace(/-/g, "_");
    product = await getItemByKey({
      key: normalized,
      fields: ["*", "files.directus_files_id.*"],
    });
  } catch (e) {
    return notFound();
  }

  if (!product) return notFound();

  return (
    <div>
      <CoverPage cover={cover} />
      <div className="px-4 lg:px-20 2xl:px-60 py-10 lg:py-20 bg-gradient-to-t from-[#F7F5DD]">
        <ProductPageClient product={product} />
      </div>
    </div>
  );
}


