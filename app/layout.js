import { Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import { register } from "swiper/element/bundle";
import Link from "next/link";
import HeaderLayout from "./components/HeaderLayout";
import Footer from "./components/Footer";
import FloatingWhatsappButton from "./components/FloatingWhatsappButton";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export const metadata = {
  title: "Inusi",
  description: "house party live",
};

export default async function RootLayout({ children }) {
  register();

  return (
    <html lang="en">
      <body className={poppins.className}>
        {/* <HeaderLayout /> */}
        <Navbar />
        {children}
        <div className="pt-10 lg:pt-20">
          <Footer />
        </div>
        <FloatingWhatsappButton />
      </body>
    </html>
  );
}
