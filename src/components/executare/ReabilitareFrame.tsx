import FormFrame, { type FormFrameTexts } from "./FormFrame";

export const REABILITARE_SRC = "/instrumente/generator-reabilitare.html";
const TARGETS = new Set(["completeaza-online", "model-cerere", "reabilitare-de-drept", "contact"]);
const TEXTE: FormFrameTexts = {
  start: "Începe completarea",
  free: "Gratuit · Fără cont · Direct în browser",
  loading: "Se încarcă formularul...",
  title: "Formular pentru completarea cererii de reabilitare",
  close: "Închide formularul și șterge datele",
  privacy: "Datele rămân în acest formular până îl închizi sau îl resetezi. Fișierele descărcate rămân pe dispozitiv.",
};

/** The Romanian rehabilitation request form, in its isolated frame. */
export default function ReabilitareFrame() {
  return (
    <div id="completeaza-online" className="scroll-mt-24 space-y-3 pt-3">
      <h3 className="text-xl font-semibold leading-snug tracking-tight">Completează cererea de reabilitare online</h3>
      <p>
        Generezi un proiect de cerere. Documentul nu este transmis instanței. Îl verifici, îl semnezi și îl depui separat.
      </p>
      <FormFrame src={REABILITARE_SRC} targets={TARGETS} texts={TEXTE} />
    </div>
  );
}
