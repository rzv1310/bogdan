import { FileDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import modele from "@/lib/schemas/executare-modele.json";

export const MODEL_NOTE =
  "Model orientativ. Completează rubricile și verifică instanța, anexele, data și semnătura înainte de depunere. În Word, șterge indicațiile dintre paranteze și variantele care nu se aplică. În PDF-ul tipărit, bifează varianta aplicabilă acolo unde există căsuțe.";
const STYLE = "min-h-11 border-[#e8d9c5] bg-[#faf0e6] text-foreground hover:bg-[#f3e4d0]";

/** Word and PDF downloads of the empty model of a page. */
export default function ModelDescarcare({ id }: { id: number }) {
  const model = modele.find((item) => item.id === id);
  if (!model) throw new Error(`Unknown model: ${id}`);
  const href = (ext: string) => `/modele/executare/${model.slug}.${ext}`;
  return (
    <div className="space-y-3 py-1">
      <div className="flex flex-wrap gap-3">
        <Button asChild variant="outline" className={STYLE}>
          <a href={href("docx")} download aria-label={`Descarcă model Word - ${model.title}`}>
            <FileDown aria-hidden="true" /> Descarcă model Word
          </a>
        </Button>
        <Button asChild variant="outline" className={STYLE}>
          <a href={href("pdf")} download aria-label={`Descarcă PDF - ${model.title}`}>
            <FileDown aria-hidden="true" /> Descarcă PDF
          </a>
        </Button>
      </div>
      <p className="text-sm text-muted-foreground">{MODEL_NOTE}</p>
    </div>
  );
}
