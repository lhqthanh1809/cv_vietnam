
import { DocumentDownload } from "iconsax-react";
import { useReactToPrint } from "react-to-print";
import { useState, useEffect, Component, useRef, Ref, RefObject } from "react";
import ReactPDF from '@react-pdf/renderer';
import CVContent from "./cv-content";
import html2pdf from "html2pdf.js";

interface PDFExportButtonProps {
  componentRef: RefObject<HTMLDivElement>;
}

export function PDFExportButton({ componentRef }: PDFExportButtonProps) {
  const handleExportPDF = useReactToPrint({
    documentTitle: "CV Export",
    contentRef: componentRef,
    onPrintError: (error) => {
      console.error("Error during PDF export:", error);
      alert("An error occurred while exporting the PDF. Please try again.");
    },
  });

  // const handleExportPDF = () => {
  //   ReactPDF.render(<CVContent/>, `${process.cwd()}/cv-export.pdf`)
  // };

  return (
    <>
      <div className="fixed top-4 right-4 z-10">
        <button
          onClick={handleExportPDF}
          className="bg-slate-800 hover:bg-slate-700 text-white px-4 py-2 rounded-lg shadow-lg transition-colors duration-200 flex items-center gap-2 print:hidden"
        >
          <DocumentDownload size="18" color="#ffffff" />
          {/* Export PDF (A4) */}
          <span className="text-sm font-medium">Xuất PDF (A4)</span>
        </button>
      </div>
    </>
  );
}
