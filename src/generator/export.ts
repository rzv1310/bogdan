/**
 * Local export of the complaint: a real DOCX and an A4 PDF with an embedded
 * Unicode font. Everything runs in the frame; nothing is fetched or sent.
 */
import { AlignmentType, Document, Packer, Paragraph, TextRun } from "docx";
import { PDFDocument, rgb, type PDFFont } from "pdf-lib";
import fontkit from "@pdf-lib/fontkit";
import regularBase64 from "../../public/fonts/NotoSans-Regular.ttf";
import boldBase64 from "./NotoSans-Bold-latin.ttf";
import { styleOf as complaintStyle, type ParagraphStyle } from "@/lib/plangeri/compose";

/** Document title, margin in points and paragraph styles; the defaults are those of the complaint. */
export interface DocumentOptions {
  title?: string;
  margin?: number;
  styleOf?: (paragraph: string, index: number) => ParagraphStyle | ExtraStyle;
}
/**
 * Styles of the models with rubrics: a label kept with its text, a hint, a tick box, an annex on a
 * new page and, only in the PDF, `rows`: one ruled writing line for each line of the paragraph.
 */
export type ExtraStyle = "label" | "hint" | "check" | "annex" | "rows";
const TITLE = "Plângere penală";

const bytes = (base64: string) => Uint8Array.from(atob(base64), (char) => char.charCodeAt(0));
// Control characters never reach the files; tabs become spaces.
// eslint-disable-next-line no-control-regex
const safe = (text: string) => text.replace(/\t/g, "    ").replace(/[\u0000-\u0008\u000B-\u001F\u007F]/g, "");

export async function buildDocx(paragraphs: string[], { title = TITLE, margin, styleOf = complaintStyle }: DocumentOptions = {}): Promise<Blob> {
  // Twips (1/20 pt); 1418 = 2.5 cm.
  const edge = margin === undefined ? 1418 : Math.round(margin * 20);
  const children = paragraphs.map((paragraph, index) => {
    const style = styleOf(paragraph, index);
    const bold = style === "title" || style === "heading" || style === "label" || style === "annex";
    return new Paragraph({
      alignment: style === "title" ? AlignmentType.CENTER : AlignmentType.LEFT,
      keepLines: style === "signature",
      // The signature never stands alone on a page of a model.
      ...(style === "label" || (style === "hint" && index + 1 < paragraphs.length && styleOf(paragraphs[index + 1], index + 1) === "signature") ? { keepNext: true } : style === "annex" ? { pageBreakBefore: true } : {}),
      spacing: { before: style === "heading" ? 240 : style === "signature" ? 480 : 0, after: style === "title" ? 320 : style === "label" ? 40 : 160, line: 300 },
      children: safe(style === "check" ? `\u2610 ${paragraph}` : paragraph)
        .split("\n")
        .flatMap((line, lineIndex) => {
          const run = (text: string, font: string) => new TextRun({ text, bold, size: style === "title" ? 28 : 22, font, break: lineIndex ? 1 : 0 });
          return style === "check" && lineIndex === 0 ? [run(line.slice(0, 1), "Segoe UI Symbol"), run(line.slice(1), "Arial")] : [run(line, "Arial")];
        }),
    });
  });
  const document = new Document({
    creator: "",
    lastModifiedBy: "",
    title,
    description: "",
    sections: [{ properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: edge, bottom: edge, left: edge, right: edge } } }, children }],
  });
  return Packer.toBlob(document);
}

const A4 = { width: 595.28, height: 841.89 };
const DEFAULT_MARGIN = 70;
/** Height of a line for handwriting. */
const ROW = 23;

/** Wraps one logical line; a word wider than the page is broken between characters. */
function wrapLine(line: string, font: PDFFont, size: number, maxWidth: number): string[] {
  const width = (text: string) => font.widthOfTextAtSize(text, size);
  const out: string[] = [];
  let current = "";
  for (const token of line.split(/(\s+)/)) {
    if (!token) continue;
    if (width(current + token) <= maxWidth) {
      current += token;
      continue;
    }
    if (current.trim()) out.push(current.replace(/\s+$/, ""));
    current = "";
    if (/^\s+$/.test(token)) continue;
    let piece = "";
    for (const char of Array.from(token)) {
      if (width(piece + char) > maxWidth && piece) {
        out.push(piece);
        piece = "";
      }
      piece += char;
    }
    current = piece;
  }
  if (current.trim() || !out.length) out.push(current.replace(/\s+$/, ""));
  return out;
}

export async function buildPdf(
  paragraphs: string[],
  { title = TITLE, margin: MARGIN = DEFAULT_MARGIN, styleOf = complaintStyle }: DocumentOptions = {},
): Promise<Blob> {
  const pdf = await PDFDocument.create();
  pdf.registerFontkit(fontkit);
  const regular = await pdf.embedFont(bytes(regularBase64), { subset: true });
  const bold = await pdf.embedFont(bytes(boldBase64), { subset: true });
  pdf.setTitle(title);
  pdf.setAuthor("");
  pdf.setCreator("");
  pdf.setProducer("");
  pdf.setSubject("");
  pdf.setKeywords([]);

  let page = pdf.addPage([A4.width, A4.height]);
  let y = A4.height - MARGIN;
  // One font resource per page and face: setFont registers a new entry on every call.
  let active: PDFFont | null = null;
  const selectFont = (font: PDFFont) => {
    if (active === font) return;
    page.setFont(font);
    active = font;
  };
  const newPage = () => {
    page = pdf.addPage([A4.width, A4.height]);
    y = A4.height - MARGIN;
    active = null;
  };

  paragraphs.forEach((paragraph, index) => {
    const style = styleOf(paragraph, index);
    if (style === "rows") {
      paragraph.split("\n").forEach(() => {
        if (y - ROW < MARGIN) newPage();
        y -= ROW;
        page.drawLine({ start: { x: MARGIN, y }, end: { x: A4.width - MARGIN, y }, thickness: 0.5, color: rgb(0.45, 0.45, 0.45) });
      });
      y -= 12;
      return;
    }
    if (style === "annex") newPage();
    const size = style === "title" ? 14 : style === "hint" ? 9 : 11;
    const indent = style === "check" ? 20 : 0;
    const lineHeight = size * 1.45;
    // The bold face is a Latin subset: text outside it keeps the regular face.
    const font = (style === "title" || style === "heading" || style === "label" || style === "annex") && /^[\u0020-\u024F\u2010-\u202F]*$/.test(paragraph) ? bold : regular;
    const lines = safe(paragraph).split("\n").flatMap((line) => wrapLine(line, font, size, A4.width - MARGIN * 2 - indent));
    y -= style === "heading" ? 10 : style === "signature" ? 26 : 0;
    // Headings stay with their first lines; the signature line is never split from its space.
    const keep = style === "signature" ? lineHeight * lines.length + 40 : style === "heading" ? lineHeight * 3 : style === "label" ? lineHeight * lines.length + 60 : lineHeight;
    if (y - keep < MARGIN) newPage();
    let box = style === "check";
    for (const line of lines) {
      if (y - lineHeight < MARGIN) newPage();
      y -= lineHeight;
      const x = style === "title" ? (A4.width - font.widthOfTextAtSize(line, size)) / 2 : MARGIN + indent;
      if (box) {
        page.drawRectangle({ x: MARGIN, y: y - 1.5, width: 11, height: 11, borderColor: rgb(0, 0, 0), borderWidth: 0.8 });
        box = false;
      }
      if (line) {
        selectFont(font);
        page.drawText(line, { x, y, size, color: rgb(0, 0, 0) });
      }
    }
    y -= style === "title" ? 16 : style === "label" ? 1 : style === "hint" && styleOf(paragraphs[index + 1] ?? "", index + 1) === "rows" ? 0 : 8;
  });

  const pages = pdf.getPages();
  pages.forEach((current, index) => {
    const label = `${index + 1} / ${pages.length}`;
    current.drawText(label, { x: (A4.width - regular.widthOfTextAtSize(label, 9)) / 2, y: 36, size: 9, font: regular, color: rgb(0.35, 0.35, 0.35) });
  });
  const data = await pdf.save();
  return new Blob([data.buffer.slice(data.byteOffset, data.byteOffset + data.byteLength) as ArrayBuffer], { type: "application/pdf" });
}

/** Saves through a Blob URL that is revoked right after use. */
export function download(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = name;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30_000);
}
