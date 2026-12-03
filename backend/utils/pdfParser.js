import { PDFParse } from "pdf-parse";

/**
 * Extract text from a PDF buffer
 * @param {Buffer | Uint8Array} fileBuffer - PDF contents
 * @returns {Promise<{text: string, numPages: number}>}
 */
export const extractTextFromPDF = async (fileBuffer) => {
  try {
    // pdf-parse expects a Uint8Array, not a Buffer
    const parser = new PDFParse(new Uint8Array(fileBuffer));
    const data = await parser.getText();

    return {
      text: data.text,
      numPages: data.numpages,
      info: data.info,
    };
  } catch (error) {
    console.error("PDF parsing error:", error);
    throw new Error("Failed to extract text from PDF");
  }
};
