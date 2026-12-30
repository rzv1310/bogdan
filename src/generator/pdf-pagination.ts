/** Measured PDF lines. Heights include the existing paragraph spacing, never character estimates. */
export interface PdfLine {
  text: string;
  paragraph: number;
  size: number;
  lineHeight: number;
  before: number;
  after: number;
  bold: boolean;
  centered: boolean;
}
export interface MeasuredParagraph {
  lines: PdfLine[];
  label: boolean;
}

/** Plan first, draw second. Breaks never orphan a label or a one-line paragraph fragment. */
export function paginateRehabilitation(paragraphs: MeasuredParagraph[], capacity: number, finalParagraph: number): PdfLine[][] {
  const lines = paragraphs.flatMap((p) => p.lines);
  const offsets = paragraphs.map((_, i) => paragraphs.slice(0, i).reduce((n, p) => n + p.lines.length, 0));
  const forbidden = new Set<number>();
  paragraphs.forEach((paragraph, i) => {
    const start = offsets[i];
    const count = paragraph.lines.length;
    // A split leaves at least two lines at both ends; shorter paragraphs stay whole.
    for (let j = 1; j < count; j++) if (j < 2 || count - j < 2) forbidden.add(start + j);
    // Blank lines delimit user-written paragraphs. Their short nonempty fragments
    // must stay whole too, even in the middle of a much longer field value.
    let segment = 0;
    for (let j = 0; j <= count; j++) {
      if (j < count && paragraph.lines[j].text.trim()) continue;
      for (let k = segment + 1; k < j; k++) if (k - segment < 2 || j - k < 2) forbidden.add(start + k);
      if (j < count && j > segment) forbidden.add(start + j); // keep the separator after its text
      segment = j + 1;
    }
    if (paragraph.label && paragraphs[i + 1]) {
      // All label lines stay with two lines of the value (or its entire shorter value).
      const end = start + count + Math.min(2, paragraphs[i + 1].lines.length);
      for (let j = start + 1; j < end; j++) forbidden.add(j);
    }
  });
  const finalStart = offsets[finalParagraph];
  if (finalStart === undefined) throw new Error('Missing final PDF block');
  // Carry the last substantive value with the entire date/signature block. A long value may
  // split, but its last fragment contains at least two lines and therefore real application text.
  const previous = paragraphs[finalParagraph - 1];
  const carry = previous ? Math.min(2, previous.lines.length) : 0;
  // Prefer carrying two complete substantive rubrics when they and the final block fit
  // a page. For a very long final value, carry only its last two lines instead.
  const lastRubrics = Math.max(0, finalParagraph - 4);
  const tailStart = offsets[lastRubrics];
  const tailHeight = lines.slice(tailStart).reduce((n, line) => n + line.before + line.lineHeight + line.after, 0);
  const togetherStart = tailHeight <= capacity ? tailStart : finalStart - carry;
  for (let j = togetherStart + 1; j < lines.length; j++) forbidden.add(j);
  const pages: PdfLine[][] = [];
  let start = 0;
  while (start < lines.length) {
    let height = 0;
    let end = start;
    let lastBreak = start;
    while (end < lines.length) {
      const line = lines[end];
      const next = height + line.before + line.lineHeight + line.after;
      if (next > capacity + 0.001) break;
      height = next;
      end++;
      // A continuation fragment must also have two lines on this page, not just at
      // the global start/end of the paragraph (important across three or more pages).
      const partial = end < lines.length && lines[end - 1].paragraph === lines[end].paragraph;
      const fragmentStart = Math.max(start, offsets[lines[end - 1].paragraph]);
      if (!forbidden.has(end) && (!partial || end - fragmentStart >= 2)) lastBreak = end;
    }
    if (end === lines.length) lastBreak = end;
    if (lastBreak === start) throw new Error('An indivisible PDF block exceeds the printable page');
    pages.push(lines.slice(start, lastBreak));
    start = lastBreak;
  }
  return pages;
}
