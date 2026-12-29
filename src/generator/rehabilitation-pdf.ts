/** Opt-in rehabilitation PDF export. The legacy complaint/model and Word exporters stay untouched. */
import { PDFDocument, rgb, type PDFFont } from "pdf-lib";
import fontkit from "@pdf-lib/fontkit";
import regularBase64 from "../../public/fonts/NotoSans-Regular.ttf";
import boldBase64 from "./NotoSans-Bold-latin.ttf";
import { paginateRehabilitation, type MeasuredParagraph } from "./pdf-pagination";
import type { DocumentOptions } from "./export";
const bytes = (base64: string) => Uint8Array.from(atob(base64), char => char.charCodeAt(0));
// eslint-disable-next-line no-control-regex
const safe = (text: string) => text.replace(/\t/g, "    ").replace(/[\u0000-\u0008\u000B-\u001F\u007F]/g, "");
const A4 = { width: 595.28, height: 841.89 };
const DEFAULT_MARGIN = 70;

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

export async function buildRehabilitationPdf(
  paragraphs: string[],
  { title, margin: MARGIN = DEFAULT_MARGIN, styleOf, rehabilitation }: DocumentOptions & { rehabilitation: "en" | "ro" },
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

    const finalParagraph = rehabilitation === "en" ? paragraphs.length - 4 : paragraphs.length - 1;
    const measured: MeasuredParagraph[] = paragraphs.map((paragraph, index) => {
      const style = styleOf(paragraph, index);
      const size = style === "title" ? 14 : style === "hint" ? 9 : 11;
      const isBold = (style === "title" || style === "heading" || style === "label") && /^[\u0020-\u024F\u2010-\u202F]*$/.test(paragraph);
      const font = isBold ? bold : regular;
      const wrapped = safe(paragraph).split("\n").flatMap((line) => wrapLine(line, font, size, A4.width - MARGIN * 2));
      return {
        label: style === "label" || style === "heading",
        lines: wrapped.map((text, at) => ({
          text, paragraph: index, size, lineHeight: size * 1.45, bold: isBold, centered: style === "title",
          before: at === 0 ? style === "signature" || (rehabilitation === "en" && index === paragraphs.length - 2) ? 26 : style === "heading" ? 10 : 0 : 0,
          after: at === wrapped.length - 1 ? style === "title" ? 16 : style === "label" ? 1 : 8 : 0,
        })),
      };
    });
    const planned = paginateRehabilitation(measured, A4.height - MARGIN * 2, finalParagraph);
    planned.forEach((plannedPage, index) => {
      if (index) newPage();
      plannedPage.forEach((line) => {
        y -= line.before + line.lineHeight;
        const font = line.bold ? bold : regular;
        selectFont(font);
        if (line.text) page.drawText(line.text, {
          x: line.centered ? (A4.width - font.widthOfTextAtSize(line.text, line.size)) / 2 : MARGIN,
          y, size: line.size, color: rgb(0, 0, 0),
        });
        y -= line.after;
      });
    });
  const pages = pdf.getPages();
  pages.forEach((current, index) => {
    const label = `${index + 1} / ${pages.length}`;
    current.drawText(label, { x: (A4.width - regular.widthOfTextAtSize(label, 9)) / 2, y: 36, size: 9, font: regular, color: rgb(0.35, 0.35, 0.35) });
  });
  const data = await pdf.save();
  return new Blob([data.buffer.slice(data.byteOffset, data.byteOffset + data.byteLength) as ArrayBuffer], { type: "application/pdf" });
}

