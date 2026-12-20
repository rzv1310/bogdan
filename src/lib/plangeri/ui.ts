/**
 * Tiny page-level store shared by the article, the online form frame and the
 * mobile bar. It only holds interface state (never anything the reader typed).
 */
type Listener = () => void;
const listeners = new Set<Listener>();
let state = { formActive: false, request: null as null | { key: string; nonce: number } };

const emit = () => listeners.forEach((listener) => listener());
export const subscribeUi = (listener: Listener) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};
export const getUi = () => state;

/** True while the reader is typing in the online form or the calculator. */
export function setFormActive(formActive: boolean) {
  if (state.formActive === formActive) return;
  state = { ...state, formActive };
  emit();
}

/** "Completează online" next to a model: open the form with that situation selected. */
export function requestGenerator(key: string) {
  state = { ...state, request: { key, nonce: (state.request?.nonce ?? 0) + 1 } };
  emit();
}

export function resetUi() {
  state = { formActive: false, request: null };
  emit();
}

const FREE_CALL_NOTE = "Prima discuție telefonică și analiza preliminară a actelor sunt gratuite și confidențiale.";

/** Interface text of the hero contact block after a Word or PDF download from the hero (supplied by the owner). */
export const HERO_CTA_AFTER_DOWNLOAD: Record<string, { title: string; text: string; note: string }> = {
  "/blog/plangere-penala": {
    title: "Vrei să verific plângerea înainte să o depui?",
    text: "Spune-mi ce s-a întâmplat și ce documente ai. Îți explic ce probe ar putea fi utile și ce trebuie să ai în vedere înainte de depunerea plângerii.",
    note: FREE_CALL_NOTE,
  },
  "/blog/plangere-prealabila": {
    title: "Nu ești sigur dacă mai ești în termen?",
    text: "Spune-mi când ai aflat despre faptă și ce demersuri ai făcut până acum. Îți explic ce trebuie verificat înainte de depunerea plângerii prealabile.",
    note: FREE_CALL_NOTE,
  },
};

/** Hero action wording for each complaint article; option titles come from the article text. */
export const HERO_ACTIONS: Record<
  string,
  { download: string; secondaryHref: string; subtitles: Record<string, string>; onlineNote?: string }
> = {
  "/blog/plangere-penala": {
    download: "Descarcă modelul gratuit",
    secondaryHref: "#completeaza-online",
    subtitles: {
      "/documente/plangeri/penala.docx": "Model editabil",
      "/documente/plangeri/penala.pdf": "Gata de tipărit",
      "#modele": "În funcție de infracțiune",
    },
    onlineNote: "Gratuit · Fără cont · Direct în browser",
  },
  "/blog/plangere-prealabila": {
    download: "Descarcă model",
    secondaryHref: "#calculator",
    subtitles: {
      "/documente/plangeri/prealabila.docx": "Model editabil",
      "/documente/plangeri/prealabila.pdf": "Gata de tipărit",
    },
  },
};

/** WhatsApp block at the end of "Cum depui o plângere penală online?" (text and address supplied by the owner). */
export const WHATSAPP_CTA = {
  title: "Vrei să mă ocup eu de plângerea ta penală?",
  label: "Scrie-mi pe WhatsApp",
  note: "Prima discuție și analiza preliminară a actelor sunt gratuite și confidențiale.",
  href: "https://wa.me/40745506443?text=Bun%C4%83%20ziua%2C%20domnule%20avocat%21%20Am%20nevoie%20de%20ajutor%20pentru%20redactarea%20%C8%99i%20depunerea%20unei%20pl%C3%A2ngeri%20penale.",
};
