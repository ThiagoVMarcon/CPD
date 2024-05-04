import React from "react";
import CoverPage from "../components/CoverPage";

import cover from "../../public/assets/cover2.jpg";

export default function page() {
  return (
    <div>
      <CoverPage cover={cover} />
      <div>
        <p>teste</p>
        <p>teste</p>
        <p>teste</p>
        <p>teste</p>
      </div>
    </div>
  );
}
