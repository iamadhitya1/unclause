import * as pdfjsLib from 'pdfjs-dist';
import mammoth from 'mammoth';
import { createWorker } from 'tesseract.js';
import pdfjsWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.js?url';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfjsWorkerUrl;

export async function extractTextFromPDF(arrayBuffer, onProgress) {
  const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
  const pages = [];
  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const content = await page.getTextContent();
    pages.push(content.items.map((item) => item.str).join(' '));
  }
  const text = pages.join('\n');

  // PDF has no text layer (scanned/image-based) — fall back to OCR
  if (!text.trim()) {
    return await ocrPDF(pdf, pdf.numPages, onProgress);
  }

  return text;
}

async function ocrPDF(pdf, totalPages, onProgress) {
  const worker = await createWorker('eng');
  const results = [];
  for (let i = 1; i <= totalPages; i++) {
    if (onProgress) onProgress(`Running OCR on page ${i} of ${totalPages}…`);
    const page = await pdf.getPage(i);
    const viewport = page.getViewport({ scale: 2 });
    const canvas = document.createElement('canvas');
    canvas.width = viewport.width;
    canvas.height = viewport.height;
    await page.render({ canvasContext: canvas.getContext('2d'), viewport }).promise;
    const { data: { text } } = await worker.recognize(canvas);
    results.push(text);
  }
  await worker.terminate();
  return results.join('\n');
}

export async function extractTextFromDOCX(arrayBuffer) {
  const result = await mammoth.extractRawText({ arrayBuffer });
  return result.value;
}

export function truncateText(text, maxChars = 120000) {
  if (text.length <= maxChars) return text;
  return text.slice(0, maxChars) + '\n\n[Document truncated for analysis]';
}
