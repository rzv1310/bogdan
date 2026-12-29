/** Entry bundled by scripts/build-modele-executare.mjs: the empty models, with the export of the online forms. */
import { buildDocx, buildPdf } from "@/generator/export";
import modele from "@/lib/schemas/executare-modele.json";
import { MARGINE, modelNecompletat, stilDocument } from "./documente";

export async function genereaza() {
  const files: { name: string; data: Uint8Array }[] = [];
  for (const model of modele) {
    const options = { title: model.title, margin: MARGINE, styleOf: stilDocument(model.title) };
    const docx = await buildDocx(modelNecompletat(model, false), options);
    const pdf = await buildPdf(modelNecompletat(model, true), options);
    files.push({ name: `${model.slug}.docx`, data: new Uint8Array(await docx.arrayBuffer()) });
    files.push({ name: `${model.slug}.pdf`, data: new Uint8Array(await pdf.arrayBuffer()) });
  }
  return files;
}
