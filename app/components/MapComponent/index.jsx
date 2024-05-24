import React from "react";

export default function MapComponent() {
  return (
    <div className="w-full px-4 lg:px-20 2xl:px-60 h-[400px]">
      <iframe
        className="w-full h-full rounded-lg border-b-4 border-customColorRed"
        src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d13936.94625214596!2d-51.207749!3d-29.1577004!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x951ea37e78aca5fb%3A0xa070e72a003218eb!2sINUSI%20%2F%20EROPLAS!5e0!3m2!1spt-BR!2sbr!4v1714853782549!5m2!1spt-BR!2sbr"
        allowFullScreen={true}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      ></iframe>
    </div>
  );
}
