import Link from "next/link";
import React from "react";

export default function Page() {
  return (
    <div className="px-4 lg:px-20 2xl:px-60 py-10 lg:py-20"> 
      <Link href={process.env.NEXT_PUBLIC_INUSI_EMAIL} className="text-blue-500 hover:text-red-500 mb-4">vendas@inusi.com.br</Link>
      <Link href={process.env.NEXT_PUBLIC_INUSI_TELEFONE_1} className="text-blue-500 hover:text-red-500 mb-4">(54) 32112999</Link>
      <Link href={process.env.NEXT_PUBLIC_INUSI_TELEFONE_2} className="text-blue-500 hover:text-red-500 mb-4">(54) 999006729</Link>
      <Link href={process.env.NEXT_PUBLIC_INUSI_FACEBOOK} className="text-blue-500 hover:text-red-500 mb-4">Facebook</Link>
      <Link href={process.env.NEXT_PUBLIC_INUSI_INSTAGRAM} className="text-blue-500 hover:text-red-500 mb-4">Instagram</Link>
    </div>
  );
}
