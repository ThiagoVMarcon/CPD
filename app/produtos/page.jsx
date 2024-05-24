'use client';

import React, { useState } from "react";
import CoverPage from "../components/CoverPage";

import { Document, Page } from 'react-pdf';

import cover from "../../public/assets/cover2.jpg";
import file from './file.pdf';

import { pdfjs } from 'react-pdf';

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.min.js',
  import.meta.url,
).toString();

pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.js`;

export default function ProductsPage() {
  
  const [numPages, setNumPages] = useState();
  const [pageNumber, setPageNumber] = useState(1)

  function onDocumentLoadSuccess(numPages) {
    setNumPages(numPages);
  }

  return (
    <div>
      <CoverPage cover={cover} />
      <div className="px-4 lg:px-20 2xl:px-60 py-10">
        <div className="w-full md:w-1/2 m-auto">
          <iframe src="https://drive.google.com/file/d/1k0FDWB5gPY3_MvpauuEt2wl0tfYI8Njl/preview" className="w-full h-[calc(100vh-211px)]" allow="autoplay"></iframe>
        </div>
      </div>
      {/* <div>
        <Document file={file} onLoadSuccess={onDocumentLoadSuccess}>
          <Page pageNumber={pageNumber} />
        </Document>
        <p>
          Page {pageNumber} of {numPages}
        </p>
      </div> */}
    </div>
  );
}
