/**
 * Applicability questions of the four English calculators, on the same rules as filtre.ts: no
 * preselected answer, and the formula runs only when every question has a compatible answer.
 * The wording comes from content/sentence-enforcement/source.md; the questions marked "added" had
 * no wording there.
 */
import type { Instrument, Intrebare, SetIntrebari } from "./filtre";

const JUDGMENT = "the final judgment";
const PRISON = "the prison record";
const q = (id: string, text: string, bun: Intrebare["bun"], act: string, extra: Partial<Intrebare> = {}): Intrebare => ({
  id,
  text,
  bun,
  stop: `Your answer to “${text}” means that the records need individual review.`,
  act,
  ...extra,
});
const PRISON_TERM = ["inchisoare"];
const WITH_TERM = ["inchisoare", "suspendare"];

const adult = q("major", "Was the person an adult at the time of each offense?", "da", JUDGMENT);
const code = q("regim", "Does only the Romanian Criminal Code in force since 1 February 2014 apply?", "da", JUDGMENT);
const special = q(
  "special",
  "Is there any foreign judgment requiring review, pardon, life sentence, educational measure or safety measure?",
  "nu",
  JUDGMENT,
);
const days = q("zile", "Does the sentence include extra days beyond whole years and months?", "nu", JUDGMENT, { tip: WITH_TERM });
const event = (id: string, text: string): Intrebare => q(id, text, "nu", "the enforcement file", { grup: "Has any of the following occurred?" });

export const QUESTIONS: Record<Instrument, Intrebare[]> = {
  liberare: [
    adult,
    code,
    special,
    q(
      "cifre",
      "Are all figures from the same prison record and free of disputed periods, unrecorded interruptions or unresolved warrants?",
      "da",
      PRISON,
    ),
    q("reinnoire", "Is an earlier court restriction on reapplying still in force?", "nu", "the decision refusing the earlier application"),
  ],
  reabilitare: [
    adult,
    code,
    special,
    days,
    q("multiple", "More than one conviction?", "nu", "all judgments"),
    q("amenda-inchisoare", "Fine and imprisonment together?", "nu", JUDGMENT),
    q("prescrisa", "Enforcement time-barred?", "nu", "the enforcement file"),
    q("alta-fapta", "Another offense or unresolved criminal proceedings?", "nu", "the criminal record certificate"),
    q("revocare", "Revocation or annulment?", "nu", "the decision on revocation or annulment"),
    // added: deferral of the sentence must not be treated as a suspended sentence.
    q("amanare-aplicare", "Did the court defer the application of the sentence instead of suspending it under supervision?", "nu", JUDGMENT, { tip: ["suspendare"] }),
    // added: decides whether the next question applies.
    q("conditionata", "Was the person released on parole?", "oricare", "the release decision", { tip: PRISON_TERM }),
    q("considerata", "Have you confirmed when the sentence was legally deemed served, rather than the day you left prison?", "da", "the release decision", {
      tip: PRISON_TERM,
      dupa: { id: "conditionata", raspuns: "da" },
    }),
    q("incerta", "Is the starting date uncertain?", "nu", "proof of payment, completion or the end of supervision"),
  ],
  // The document lists these cases without wording: every question below, except the shared ones, is added.
  contopire: [
    adult,
    code,
    special,
    days,
    q("mixte", "Do any of the judgments also impose a criminal fine?", "nu", "each judgment"),
    q("recidiva", "Does any judgment find repeat offending?", "nu", "each judgment"),
    q("intermediara", "Does any judgment find intermediate plurality?", "nu", "each judgment"),
    q("contopite", "Does any term entered already combine several sentences?", "nu", "each judgment"),
    q("revocari", "Has a suspended sentence, a deferred sentence or a conditional release been revoked or annulled?", "nu", "the decision on revocation or annulment"),
    q("legi", "Were the sentences set under different criminal laws?", "nu", "each judgment"),
  ],
  prescriptie: [
    {
      ...q(
        "imprescriptibila",
        "Does the conviction involve genocide, crimes against humanity, war crimes, murder, aggravated murder or an intentional offense resulting in death?",
        "nu",
        JUDGMENT,
      ),
      stop: "Article 161 of the Criminal Code excludes limitation for the principal sentence for these offenses.",
    },
    // added: the document asks for this confirmation without wording.
    q("supusa", "Have you confirmed that this sentence is subject to a limitation period?", "da", "the final judgment and Article 161 of the Criminal Code"),
    adult,
    code,
    special,
    { ...days, tip: PRISON_TERM },
    event("inceputa", "Enforcement started or a partial payment was made"),
    event("inlocuire", "Fine replaced with community work"),
    event("noua", "Another offense"),
    event("suspendari", "Suspension or interruption of the limitation period"),
    event("amanari", "Postponement of enforcement"),
    event("sustragere", "Evasion after enforcement began"),
    event("revocari", "Revocation or annulment"),
    event("internationale", "A warrant or international proceedings"),
    event("modificari", "Change in the sentence"),
    event("necunoscute", "Any other act with an uncertain effect"),
  ],
};
export const SET_EN: SetIntrebari = { lista: QUESTIONS, nesigur: (text) => `You answered “Not sure” to “${text}”` };

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
/** 2029-03-13 -> "13 March 2029"; never the American order. */
export const dateEn = (iso: string) => {
  const [year, month, day] = iso.split("-").map(Number);
  return `${day} ${MONTHS[month - 1]} ${year}`;
};
const part = (n: number, unit: string) => (n === 0 ? "" : `${n} ${unit}${n === 1 ? "" : "s"}`);
/** 27 months, 20 days -> "2 years, 3 months and 20 days". */
export function termEn(months: number, extraDays = 0): string {
  const parts = [part(Math.floor(months / 12), "year"), part(months % 12, "month"), part(extraDays, "day")].filter(Boolean);
  if (parts.length === 0) return "0 months";
  return parts.length === 1 ? parts[0] : `${parts.slice(0, -1).join(", ")} and ${parts[parts.length - 1]}`;
}
export const daysEn = (n: number) => `${n.toLocaleString("en-US")} ${n === 1 ? "day" : "days"}`;
