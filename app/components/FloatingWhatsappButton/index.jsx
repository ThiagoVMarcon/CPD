"use client";

import React from "react";
import { FloatingWhatsApp } from "react-floating-whatsapp";
import logo from "../../../public/assets/logo.jpeg";

export default function FloatingWhatsappButton() {
  return (
    <div>
      <FloatingWhatsApp
        phoneNumber={process.env.NEXT_PUBLIC_INUSI_TELEFONE_2}
        accountName="Inusi"
        statusMessage="Online"
        chatMessage="Olá! Como podemos te ajudar?"
        placeholder="Escreva sua mensagem..."
        avatar={logo.src}
      />
    </div>
  );
}
