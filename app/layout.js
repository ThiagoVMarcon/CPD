import { Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import { register } from "swiper/element/bundle";
import Footer from "./components/Footer";
import FloatingWhatsappButton from "./components/FloatingWhatsappButton";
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

// export const dynamic = "force-dynamic";

export default async function RootLayout({ children }) {
  register();
  return (
    <html lang="pt-BR">
      <body className={poppins.className}>
        <meta
          name="google-site-verification"
          content="oO7McetzohTN_CeuGJ09m4rmhBVk6AITJBBMP_kHZ9U"
        />
        {/* <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=AW-16647284459"
        ></Script> */}
        {/* <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'AW-16647284459');
            `,
          }}
        /> */}
        {/* <Script
          id="gtag"
          dangerouslySetInnerHTML={{
            __html: `
              gtag('set', {
              'phone_conversion_number': '+5554999006729',
              'phone_conversion_ids': ['AW-16647284459']
            });
            gtag('config', 'AW-16647284459');
            `,
          }}
        /> */}

        <Script id="gtm" strategy="afterInteractive">
          {`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-MSM9MR4H');
          `}
        </Script>
        <Script src="https://www.google.com/recaptcha/api.js" />
        <Script id="google-analytics">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'GTM-MSM9MR4H');
          `}
        </Script>
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-MSM9MR4H"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          ></iframe>
        </noscript>

        <Script
          id="fb-pixel"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              !function(f,b,e,v,n,t,s)
              {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};
              if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
              n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];
              s.parentNode.insertBefore(t,s)}(window, document,'script',
              'https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', ${process.env.NEXT_PUBLIC_FACEBOOK_PIXEL_ID});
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
