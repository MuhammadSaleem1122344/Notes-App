import { jsPDF } from "jspdf";
import type { Note } from "../types";

/**
 * Export a note as a professional PDF
 * @param note Note object containing title, content, and optional tags
 */
export const exportNoteAsPDF = (note: Note) => {
  const doc = new jsPDF({ orientation: "portrait", unit: "pt", format: "a4" });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 40;
  const maxLineWidth = pageWidth - 2 * margin;

  // ================= TITLE =================
  doc.setFont("helvetica", "bold");
  doc.setFontSize(20);
  doc.text(note.title, margin, 50);

  // ================= TAGS =================
  if (note.tags && note.tags.length > 0) {
    doc.setFontSize(10);
    doc.setFont("helvetica", "italic");
    doc.setTextColor(100, 100, 100);
    const tagsText = note.tags.map(tag => `#${tag}`).join("  ");
    doc.text(tagsText, margin, 70);
    doc.setTextColor(0, 0, 0);
  }

  // ================= CONTENT =================
  doc.setFont("helvetica", "normal");
  doc.setFontSize(12);

  const lines = doc.splitTextToSize(note.content, maxLineWidth);
  let y = 100;
  const lineHeight = 16;

  lines.forEach((line, idx) => {
    if (y + lineHeight > pageHeight - margin) {
      doc.addPage();
      y = margin;
    }
    doc.text(line, margin, y);
    y += lineHeight;
  });

  // ================= FOOTER =================
  const pageCount = doc.internal.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFontSize(9);
    doc.setTextColor(150, 150, 150);
    doc.text(`Page ${i} of ${pageCount}`, pageWidth - margin - 60, pageHeight - 20);
  }

  // ================= SAVE PDF =================
  doc.save(`${note.title.replace(/\s+/g, "_")}.pdf`);
};
