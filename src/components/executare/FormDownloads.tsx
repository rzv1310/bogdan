import { FileDown } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const STYLE = "min-h-11 border-[#e8d9c5] bg-[#faf0e6] text-foreground hover:bg-[#f3e4d0]";
const fileName = (href: string) => href.split("/").pop();

/** Word and PDF downloads of an English form, with a link to its Romanian version when the document gives one. */
export default function FormDownloads({ name, form }: { name: string; form: { docx: string; pdf: string; ro?: string } }) {
  return (
    <div className="flex flex-wrap items-center gap-3 py-1">
      <Button asChild variant="outline" className={STYLE}>
        <a href={form.docx} download={fileName(form.docx)} aria-label={`Download Word - ${name}`}>
          <FileDown aria-hidden="true" /> Download Word
        </a>
      </Button>
      <Button asChild variant="outline" className={STYLE}>
        <a href={form.pdf} download={fileName(form.pdf)} aria-label={`Download PDF - ${name}`}>
          <FileDown aria-hidden="true" /> Download PDF
        </a>
      </Button>
      {form.ro && (
        <Link to={form.ro} hrefLang="ro" className="inline-flex min-h-11 items-center text-primary underline hover:text-primary/80">
          Romanian version
        </Link>
      )}
    </div>
  );
}
