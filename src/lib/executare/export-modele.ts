/** Entry bundled by scripts/build-modele-executare.mjs: the empty models, with the export of the online forms. */
import { buildDocx, buildPdf } from "@/generator/export";
import modele from "@/lib/schemas/executare-modele.json";
import { modelNecompletat, pentruExport, type Model } from "./documente";

export async function genereaza() {
  const files: { name: string; data: Uint8Array }[] = [];
  for (const model of modele as Model[]) {
    const docx = await buildDocx(...pentruExport(modelNecompletat(model, false), model.title));
    const pdf = await buildPdf(...pentruExport(modelNecompletat(model, true), model.title));
    files.push({ name: `${model.slug}.docx`, data: new Uint8Array(await docx.arrayBuffer()) });
    files.push({ name: `${model.slug}.pdf`, data: new Uint8Array(await pdf.arrayBuffer()) });
  }
  return files;
}
