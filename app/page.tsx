"use client"
import CVContent from "@/components/cv-content"
import { PDFExportButton } from "@/components/pdf-export-button"
import { Merriweather } from "next/font/google"
import { ref } from "process"
import React from "react"


const merriweather = Merriweather({
  subsets: ["latin"],
  weight: ["300", "400", "700", "900"],
})

export default function CVPage() {
  const cvContentRef = React.useRef<HTMLDivElement>(null)
  
  return (
    <div className={`min-h-screen bg-gray-50 py-8 ${merriweather.className}`}>
      {/* PDF Export Button */}
      {/* <PDFExportButton componentRef={cvContentRef} /> */}

      <CVContent ref={cvContentRef}/>
    </div>
  )
}
