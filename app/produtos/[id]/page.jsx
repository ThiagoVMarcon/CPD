import Image from "next/image";
import { notFound } from "next/navigation";
import getItemByKey from "@/services/directus-cms/getItemByKey";
import logo from "@/public/assets/logo2.png";
import ProductGallery from "@/app/components/ProductGallery";
import CoverPage from "@/app/components/CoverPage";
import cover from "@/public/assets/cover2.jpg";

export async function generateMetadata({ params }) {
  try {
    const normalized = params.id.replace(/-/g, "_");
    const product = await getItemByKey({
      key: normalized,
      fields: ["*", "files.directus_files_id.*"],
    });

    if (!product) return {};

    const title = `${product.nome} | Inusi`;
    const description = product.descricao || "Produto Inusi";
    const image = product.files?.[0]?.fileUrl || logo.src;

    return {
      title,
      description,
      alternates: { canonical: `${process.env.SITE_URL}/produtos/${params.id}` },
      metadataBase: new URL(process.env.SITE_URL),
      openGraph: {
        title,
        description,
        url: `${process.env.SITE_URL}/produtos/${params.id}`,
        siteName: "Inusi",
        images: image,
        type: "website",
      },
      robots: {
        index: true,
        follow: true,
        googleBot: { index: true, follow: true },
      },
    };
  } catch (e) {
    return {};
  }
}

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
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div>
          <ProductGallery files={product.files} productName={product.nome} />
        </div>

        <div className="w-full">
          <h1 className="text-2xl lg:text-4xl font-bold text-customColorDarkGray mb-4">
            {product.nome}
          </h1>
          {product.descricao && (
            <p className="text-customColorDarkGray mb-6">{product.descricao}</p>
          )}
          {product.files?.length > 0 && (
            <div>
              <h2 className="text-xl font-semibold text-customColorDarkGray mb-2">
                Especificações
              </h2>
              <ul className="list-disc pl-5">
                {product.files.map((file, index) => (
                  <li key={index} className="mb-2">
                    <span className="font-semibold mr-2">{file.fileName}:</span>
                    {Array.isArray(file.fileTags) ? (
                      <>
                        <span>{file.fileTags[0]}</span>
                        <span className="mx-1">-</span>
                        <span className="font-semibold">{file.fileTags[1]}</span>{" "}
                      </>
                    ) : null}
                    {file.fileDescription}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  </div>
  );
}


