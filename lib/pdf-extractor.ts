declare global {
  interface Window {
    pdfjsLib?: any
  }
}

export const loadPDFJS = async (): Promise<any> => {
  if (typeof window === 'undefined') {
    throw new Error('PDF.js can only be used in the browser');
  }

  if (window.pdfjsLib) {
    return window.pdfjsLib;
  }

  // Load PDF.js from CDN
  await new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';
    script.onload = resolve;
    script.onerror = () => reject(new Error('Failed to load PDF.js'));
    document.head.appendChild(script);
  });

  // Set worker source
  window.pdfjsLib.GlobalWorkerOptions.workerSrc = 
    'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

  return window.pdfjsLib;
};

export const extractTextFromPDF = async (file: File): Promise<string> => {
  const pdfjsLib = await loadPDFJS();
  
  // Read file as array buffer
  const arrayBuffer = await file.arrayBuffer();
  const typedarray = new Uint8Array(arrayBuffer);
  
  // Load the PDF document
  const loadingTask = pdfjsLib.getDocument(typedarray);
  const pdf = await loadingTask.promise;
  
  let fullText = '';
  const totalPages = pdf.numPages;

  // Loop through all pages
  for (let pageNum = 1; pageNum <= totalPages; pageNum++) {
    const page = await pdf.getPage(pageNum);
    const textContent = await page.getTextContent();
    
    // Extract text items from the page
    const pageText = textContent.items.map((item: any) => item.str).join(' ');
    fullText += pageText + '\n';
  }

  return fullText.trim();
};
