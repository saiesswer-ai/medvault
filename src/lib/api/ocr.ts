import { OcrExtraction } from "../types/ocr"

export async function extractMedicinesFromImage(file: File): Promise<OcrExtraction> {
  // Simulate longer delay for OCR
  await new Promise(resolve => setTimeout(resolve, 2000))
  
  const isHandwritten = file.name.toLowerCase().includes("handwritten")
  const fileExtension = file.name.split('.').pop()?.toLowerCase()
  const type = fileExtension === 'pdf' ? 'pdf' : 'image'
  
  const baseExtraction: OcrExtraction = {
    extraction_id: `OCR-${Math.random().toString(36).substring(2, 9).toUpperCase()}`,
    source_filename: file.name,
    source_type: type,
    status: isHandwritten ? "low_confidence" : "completed",
    medicines: [],
    created_at: new Date().toISOString()
  }

  if (isHandwritten) {
    baseExtraction.medicines = [
      { id: "1", name: "Amoxicillin 500mg", confidence: "high", raw_text_snippet: "Amoxicillin 500mg" },
      { id: "2", name: "Paracetamol", confidence: "medium", raw_text_snippet: "Paracetmol 500" },
      { id: "3", name: "Ibuprofen", confidence: "low", raw_text_snippet: "Ibuprf 400" },
    ]
  } else {
    baseExtraction.medicines = [
      { id: "1", name: "Lisinopril 10mg", confidence: "high", raw_text_snippet: "Lisinopril 10mg" },
      { id: "2", name: "Atorvastatin 20mg", confidence: "high", raw_text_snippet: "Atorvastatin 20mg" },
      { id: "3", name: "Metformin 500mg", confidence: "high", raw_text_snippet: "Metformin 500mg" },
    ]
  }

  return baseExtraction
}
