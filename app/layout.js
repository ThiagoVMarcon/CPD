import { Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import { register } from "swiper/element/bundle";
import Footer from "./components/Footer";
import FloatingWhatsappButton from "./components/FloatingWhatsappButton";

import getItems from "@/services/directus-cms/getItems";
import processItems from "@/services/directus-cms/processItems";
import Script from "next/script";
import Catalog from "./components/Catalog";

// The following import prevents a Font Awesome icon server-side rendering bug,
// where the icons flash from a very large icon down to a properly sized one:
import "@fortawesome/fontawesome-svg-core/styles.css";
// Prevent fontawesome from adding its CSS since we did it manually above:
import { config } from "@fortawesome/fontawesome-svg-core";
config.autoAddCss = false; /* eslint-disable import/first */

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

// export const metadata = {
//   title: "Inusi",
//   description: "house party live",
// };

export const dynamic = "force-dynamic";

export default async function RootLayout({ children }) {
  register();

  return (
    <html lang="pt-BR">
      <body className={poppins.className}>
        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=AW-16647284459"
        ></Script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'AW-16647284459');
            `,
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              gtag('set', {
              'phone_conversion_number': '+5554999006729',
              'phone_conversion_ids': ['AW-16647284459']
            });
            gtag('config', 'AW-16647284459');
            `,
          }}
        />
        <Navbar />
        {children}
        <div>
          <Footer />
        </div>
        <FloatingWhatsappButton />
        <Catalog />
      </body>
    </html>
  );
}
