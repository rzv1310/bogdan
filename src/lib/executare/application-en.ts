/**
 * English working draft of the rehabilitation application, ported from the reference module of the
 * approved document (content/sentence-enforcement/source.md, generator.mjs). Pure: no storage, no
 * network. `rows` is the only source of the preview, Word and PDF; nothing the reader types is
 * corrected or punctuated. On top of the module it keeps the safeguards of the Romanian form
 * (cerere.ts): future dates are refused and unanswered questions count as missing information.
 */
import { oprit, reabilitare } from "./calc";
import { dateEn } from "./questions-en";
import type { Bloc } from "./documente";

export const questions = [
  "Are you applying for yourself?",
  "Does the application concern a single conviction?",
  "Was the sentence served without enforcement becoming time-barred?",
  "Are there other convictions, another offense or pending criminal proceedings?",
  "Was this a foreign conviction?",
  "Do any special circumstances apply, including a juvenile offense, a life term, a pardon, revocation, annulment or a fine alongside imprisonment?",
  "Does the conviction fall entirely under the Romanian Criminal Code in force since 1 February 2014?",
  "Does the decision include an educational or safety measure?",
  "Does the prison term include additional days beyond the years and months?",
  "Do you have a document confirming the completion date?",
];
/** Answers of the first six questions that keep the form suitable, and of the last four that allow the date check. */
const SUITABLE = [true, true, true, false, false, false];
const CHECKABLE = [true, false, false, true];
export const DEEMED = "Have you confirmed when the sentence was legally deemed served, rather than the day you left prison?";

export const labels = {
  court: "Court to which you are applying",
  name: "Full name",
  address: "Home address",
  kind: "Type of judgment",
  number: "Judgment number",
  judgment: "Date of judgment",
  trial: "Trial court",
  file: "Case number",
  how: "How the judgment became final",
  final: "Date it became final",
  offense: "Offense",
  law: "Legal classification",
  years: "Years",
  months: "Months (0 to 11)",
  mode: "How the principal sentence was served",
  start: "Date the sentence was completed or legally deemed served",
  proof: "Evidence of completion",
  date: "Application date",
  basis: "Legal basis and waiting period",
  math: "Your calculation and starting date",
  other: "Declaration concerning other offenses and proceedings",
  costs: "Court costs and evidence of payment",
  civil: "Civil obligations, payments, inability to pay or waiver and supporting evidence",
  info: "Further information (optional)",
  evidence: "Evidence requested",
  attachments: "Attachments",
} as const;
export type Field = keyof typeof labels;
export const DATES = ["judgment", "final", "start", "date"] as const;
export type DateField = (typeof DATES)[number];
const isDateField = (key: string): key is DateField => (DATES as readonly string[]).includes(key);

export type SentenceType = "" | "long" | "short" | "suspended" | "fine" | "unknown";
export const TYPES: [Exclude<SentenceType, "">, string][] = [
  ["long", "Prison term served, over 2 years"],
  ["short", "Prison term served, up to 2 years"],
  ["suspended", "Suspended prison sentence"],
  ["fine", "Criminal fine"],
  ["unknown", "Not sure"],
];
export const MODES = ["Served in full", "Conditional release", "Other", "Not sure"] as const;

/** true = Yes, false = No, null = Not sure, undefined = not answered yet. */
export type Answer = boolean | null | undefined;
export interface Period {
  id: number;
  start: string;
  end: string;
  current: boolean;
  details: string;
  /** Only for the work list. */
  unemployed?: boolean;
}
export type Application = Record<Field, string> & {
  type: SentenceType;
  answers: Answer[];
  deemed: Answer;
  /** Name and address stay blank lines, to be written by hand. */
  hand: boolean;
  homes: Period[];
  jobs: Period[];
};
export const period = (id: number): Period => ({ id, start: "", end: "", current: false, details: "" });
export const emptyApplication = (): Application => ({
  ...(Object.fromEntries(Object.keys(labels).map((key) => [key, ""])) as Record<Field, string>),
  type: "",
  answers: questions.map(() => undefined),
  deemed: undefined,
  hand: false,
  homes: [period(1)],
  jobs: [period(1)],
});
export const LISTS = [
  ["homes", "Places of residence"],
  ["jobs", "Employment history"],
] as const;

const validDate = (iso: string) => /^\d{4}-\d\d-\d\d$/.test(iso) && Number.isFinite(Date.parse(iso)) && new Date(iso).toISOString().slice(0, 10) === iso;
const show = (iso: string) => (validDate(iso) ? dateEn(iso) : iso);
// Only control characters and the outer spaces go; everything else stays as typed.
// eslint-disable-next-line no-control-regex
const neat = (text: string) => String(text ?? "").replace(/\r\n?/g, "\n").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim();
const MISSING = "[To be completed]";
const LINE = "____________________";
export const DRAFT = "DRAFT FOR REVIEW";
export const TITLE = "Application for judicial rehabilitation";

/** Step 1: null when the form fits, otherwise why it does not. */
export function unsuitable(s: Application): string | null {
  if (["fine", "suspended", "short"].includes(s.type))
    return "Automatic rehabilitation may apply. Check the waiting period and conditions before using a court application.";
  if (s.type !== "long" || !SUITABLE.every((value, index) => s.answers[index] === value))
    return "This form cannot determine the appropriate procedure for these circumstances. Ask for an individual review.";
  return null;
}

/** Step 2 and the application date: impossible terms and dates. `field` is the input to correct. */
export function convictionError(s: Application, today: string): { field: Field; text: string } | null {
  const [years, months] = [neat(s.years), neat(s.months)];
  const whole = (text: string) => !text || /^\d+$/.test(text);
  if (!whole(years) || Number(years) > 30) return { field: "years", text: "Enter whole years and months within range." };
  if (!whole(months) || Number(months) > 11) return { field: "months", text: "Enter whole years and months within range." };
  const total = Number(years) * 12 + Number(months);
  if (years && months && (total <= 24 || total > 360))
    return { field: "years", text: "The term must be over 2 years and no more than 30 years for this form." };
  const order = "Check the order of the judgment, finality, completion and application dates.";
  let previous = "";
  for (const field of DATES) {
    const value = s[field];
    if (!value) continue;
    if (!validDate(value) || value < previous) return { field, text: order };
    if (field !== "date" && value > today) return { field, text: "This date cannot be in the future." };
    previous = value;
  }
  return null;
}

/** Step 3: intervals that cannot be right, and stretches that are not covered. */
export function checkPeriods(s: Application, key: "homes" | "jobs", today: string): { errors: string[]; gaps: string[] } {
  const title = LISTS.find(([list]) => list === key)![1];
  const list = s[key];
  const errors: string[] = [];
  const gaps: string[] = list.length ? [] : [title];
  // Without an application date, nothing can end later than today.
  const limit = s.date || today;
  let previous = "";
  list.forEach((row, index) => {
    const end = row.current ? s.date : row.end;
    if (!row.start || !end || !(row.unemployed && key === "jobs" ? "x" : neat(row.details))) gaps.push(`${title} ${index + 1}`);
    if ((row.start && !validDate(row.start)) || (end && !validDate(end)) || (row.start && end && end < row.start) || row.start > limit || end > limit)
      errors.push(`${title} ${index + 1}. Check the interval against the ${s.date ? "application date" : "current date"}.`);
    if (previous && end && end < previous) errors.push(`${title}. List the periods in date order.`);
    if (
      (index === 0 && s.start && row.start > s.start) ||
      (previous && row.start && Date.parse(row.start) - Date.parse(previous) > 86400000) ||
      (index === list.length - 1 && s.date && end && end < s.date)
    )
      gaps.push(`${title} has an uncovered period`);
    previous = end;
  });
  return { errors: [...new Set(errors)], gaps: [...new Set(gaps)] };
}

export interface Evaluation {
  status: "blocked" | "draft" | "standard";
  note: string;
  rows: [label: string, value: string][];
  gaps: string[];
  errors: string[];
  /** Estimated last day of the waiting period, when it can be checked. */
  ref?: string;
}
export function evaluate(s: Application, today: string): Evaluation {
  const blocked = (errors: string[]): Evaluation => ({ status: "blocked", note: "", rows: [], gaps: [], errors });
  const reason = unsuitable(s) ?? convictionError(s, today)?.text;
  if (reason) return blocked([reason]);

  const byHand = (key: string) => s.hand && (key === "name" || key === "address");
  const value = (key: Field) => (key === "mode" && s.mode === "Not sure" ? "" : isDateField(key) ? show(s[key]) : neat(s[key]));
  const gaps: string[] = (Object.keys(labels) as Field[]).filter((key) => key !== "info" && !byHand(key) && !value(key)).map((key) => labels[key]);
  questions.forEach((text, index) => index >= SUITABLE.length && s.answers[index] === undefined && gaps.push(text));
  if (s.mode === "Conditional release" && s.deemed === undefined) gaps.push(DEEMED);
  const errors: string[] = [];
  const periods: [string, string][] = [];
  for (const [key, title] of LISTS) {
    const found = checkPeriods(s, key, today);
    errors.push(...found.errors);
    gaps.push(...found.gaps);
    periods.push([
      title,
      s[key]
        .map((row) => {
          const end = row.current ? s.date : row.end;
          return [show(row.start) || MISSING, show(end) || MISSING, (row.unemployed && key === "jobs" ? "Not employed" : neat(row.details)) || MISSING].join(" / ");
        })
        .join("\n") || MISSING,
    ]);
  }
  if (errors.length) return blocked(errors);

  const simple =
    CHECKABLE.every((expected, index) => s.answers[index + SUITABLE.length] === expected) &&
    (s.mode === "Served in full" || (s.mode === "Conditional release" && s.deemed === true)) &&
    Boolean(neat(s.years) && neat(s.months));
  const result = reabilitare({ tip: "inchisoare", luni: Number(s.years) * 12 + Number(s.months), start: s.start, simplu: simple });
  const ref = oprit(result) ? undefined : result.reper;
  const note =
    !ref || !s.date
      ? "The waiting period cannot be checked automatically for this case."
      : s.date < ref
        ? `The waiting period appears incomplete on the application date. Estimated completion is ${show(ref)}. Check before filing.`
        : s.date === ref
          ? `Your application date is the estimated last day of the waiting period, ${show(ref)}. Confirm the date before filing.`
          : `Estimated completion of the waiting period is ${show(ref)}. The court must also consider the other conditions.`;
  const draft = gaps.length > 0 || !ref || !s.date || s.date <= ref;

  const line = (key: Field): [string, string] => [labels[key], byHand(key) ? LINE : value(key) || MISSING];
  const rows: [string, string][] = [
    ...(draft ? ([[DRAFT, note], ...(gaps.length ? [["Missing or incomplete information", gaps.join("\n")]] : [])] as [string, string][]) : []),
    [TITLE, "English working draft only. Prepare the Romanian text before filing."],
    ...(["court", "name", "address"] as const).map(line),
    [
      "Request",
      "I request judicial rehabilitation for the conviction identified below under Articles 166 to 168 of the Romanian Criminal Code and Articles 529 and 530 of the Code of Criminal Procedure.",
    ],
    ...(["kind", "number", "judgment", "trial", "file", "how", "final", "offense", "law", "years", "months", "mode", "start", "proof"] as const).map(line),
    ["Assessment", "I ask the court to determine whether the conditions for rehabilitation have been met."],
    ...(["basis", "math"] as const).map(line),
    ...periods,
    ...(["other", "costs", "civil", "info", "evidence", "attachments", "date"] as const).filter((key) => key !== "info" || neat(s.info)).map(line),
    ["Signature", LINE],
  ];
  return { status: draft ? "draft" : "standard", note, rows, gaps, errors, ref };
}

/** The rows as document paragraphs: label and value are always separate, and typed text never sets a style. */
export const toBlocks = (rows: Evaluation["rows"]): Bloc[] =>
  rows.flatMap(([label, value]): Bloc[] => [
    { text: label, style: label === TITLE ? "title" : label === DRAFT ? "heading" : "label" },
    { text: value, style: "body" },
  ]);
export const fileName = (status: Evaluation["status"]) => (status === "draft" ? "draft-for-review-judicial-rehabilitation" : "judicial-rehabilitation-en");
