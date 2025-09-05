import { notFound } from "next/navigation";
import getItemByKey from "@/services/directus-cms/getItemByKey";
import logo from "@/public/assets/logo2.png";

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

export default async function ProductLayout({ children, params }) {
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

  return children;
}
