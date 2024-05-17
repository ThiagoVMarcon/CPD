import { Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import { register } from "swiper/element/bundle";
import Link from "next/link";
import HeaderLayout from "./components/HeaderLayout";
import Footer from "./components/Footer";
import FloatingWhatsappButton from "./components/FloatingWhatsappButton";

import getItems from "@/services/directus-cms/getItems";
import processItems from "@/services/directus-cms/processItems";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export const metadata = {
  title: "Inusi",
  description: "house party live",
};

export const dynamic = "force-dynamic";

export default async function RootLayout({ children }) {
  const keys = ["test"];
  const items = await getItems({
    fields: ["*", "files.directus_files_id.*"],
    key: keys,
  });
  const logos = await processItems("test", items);
  console.log(logos);
  // const [socialItems] = items.filter((c) => c.key === "headersocial");

  register();

  return (
    <html lang="en">
      <body className={poppins.className}>
        <Navbar />
        {children}
        <div>
          <Footer />
        </div>
        <FloatingWhatsappButton />
      </body>
    </html>
  );
}
