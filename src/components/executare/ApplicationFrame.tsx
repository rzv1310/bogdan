import FormFrame, { type FormFrameTexts } from "./FormFrame";

export const APPLICATION_SRC = "/tools/judicial-rehabilitation.html";
const TARGETS = new Set(["prepare-online", "application-form", "automatic-rehabilitation", "contact"]);
const TEXTS: FormFrameTexts = {
  start: "Start preparing my draft",
  free: "Free · No account · In your browser",
  loading: "Loading the form...",
  title: "Judicial rehabilitation application form",
  close: "Close form",
  privacy: "Your answers stay in this form until you close or reset it. Downloaded files remain on your device. Nothing is sent to a court.",
};

/** The English rehabilitation application form, in its isolated frame. */
export default function ApplicationFrame() {
  return <FormFrame src={APPLICATION_SRC} targets={TARGETS} texts={TEXTS} stepTarget="prepare-online" />;
}
