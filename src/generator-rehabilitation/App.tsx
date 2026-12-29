import { buildRehabilitationPdf } from "@/generator/rehabilitation-pdf";
/**
 * English rehabilitation application, on the same isolation rules as the Romanian form
 * (src/generator-reabilitare): it runs alone in a sandboxed frame, with no network, storage or
 * analytics. The answers live only in memory and are wiped on reset, when the page is left and
 * when it is restored from the bfcache. The page around it only learns the frame height and which
 * page anchor to scroll to.
 */
import { useCallback, useEffect, useRef, useState } from "react";
import {
  checkPeriods,
  convictionError,
  DEEMED,
  emptyApplication,
  evaluate,
  fileName,
  labels,
  LISTS,
  MODES,
  period,
  questions,
  TITLE,
  toBlocks,
  TYPES,
  unsuitable,
  type Answer,
  type Application,
  type DateField,
  type Field,
  type Period,
} from "@/lib/executare/application-en";
import { pentruExport } from "@/lib/executare/documente";
import { aziBucuresti } from "@/lib/plangeri/termen";
import { buildDocx, download } from "@/generator/export";

const STEPS = ["Is this the right form?", "Court and conviction", "History and supporting documents", "Review your application"];
const YES_NO: [string, Exclude<Answer, undefined>][] = [
  ["Yes", true],
  ["No", false],
  ["Not sure", null],
];
const tell = (message: Record<string, unknown>) => window.parent?.postMessage(message, "*");
const goTo = (value: string) => tell({ type: "reab-goto", value });
const FREE = { autoComplete: "off", autoCorrect: "off", autoCapitalize: "off", spellCheck: false } as const;
const started = (form: Application) => JSON.stringify(form) !== JSON.stringify(emptyApplication()) || form.answers.some((answer) => answer !== undefined);

export default function App() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<Application>(emptyApplication);
  /** The steps the reader has tried to leave; their missing answers are then marked. */
  const [tried, setTried] = useState<number[]>([]);
  const [showGaps, setShowGaps] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const [status, setStatus] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  const clearButton = useRef<HTMLButtonElement>(null);
  const nextId = useRef(1);

  const reset = useCallback(() => {
    setStep(0);
    setForm(emptyApplication());
    setTried([]);
    setShowGaps(false);
    setConfirm(false);
    setFailed(false);
    setStatus("");
  }, []);

  useEffect(() => {
    const report = () => tell({ type: "reab-height", value: Math.ceil(document.body.getBoundingClientRect().height) });
    const observer = new ResizeObserver(report);
    observer.observe(document.body);
    report();
    tell({ type: "reab-ready" });
    const onPageShow = (event: PageTransitionEvent) => event.persisted && reset();
    window.addEventListener("pagehide", reset);
    window.addEventListener("pageshow", onPageShow);
    return () => {
      observer.disconnect();
      window.removeEventListener("pagehide", reset);
      window.removeEventListener("pageshow", onPageShow);
    };
  }, [reset]);

  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    heading.current?.focus({ preventScroll: true });
    goTo("prepare-online");
  }, [step]);

  const today = aziBucuresti();
  const set = (patch: Partial<Application>) => {
    setForm((current) => ({ ...current, ...patch }));
    setShowGaps(false);
    setStatus("");
  };
  const result = evaluate(form, today);
  const wrong = convictionError(form, today);
  const periods = { homes: checkPeriods(form, "homes", today), jobs: checkPeriods(form, "jobs", today) };
  const blocks = toBlocks(result.rows);
  const draft = result.status !== "standard";
  const byLaw = ["fine", "suspended", "short"].includes(form.type);
  const unanswered = !form.type || form.answers.slice(0, 6).some((answer) => answer === undefined);
  const refused = byLaw || form.type === "unknown" || (!unanswered && unsuitable(form)) || form.answers.slice(0, 6).some((answer, index) => answer === null || (answer !== undefined && answer !== index < 3));

  const error = (key: Field) => (wrong?.field === key ? wrong.text : "");
  const text = (key: Field, options: { hint?: string; rows?: number; numeric?: boolean } = {}) => {
    const problem = error(key);
    const common = {
      ...FREE,
      id: `f-${key}`,
      value: form[key],
      "aria-invalid": problem ? true : undefined,
      "aria-describedby": [options.hint && `f-${key}-h`, problem && `f-${key}-e`].filter(Boolean).join(" ") || undefined,
    };
    return (
      <div className="field" key={key}>
        <label htmlFor={`f-${key}`}>{labels[key]}</label>
        {options.hint && (
          <p className="hint" id={`f-${key}-h`}>
            {options.hint}
          </p>
        )}
        {options.rows ? (
          <textarea {...common} rows={options.rows} onChange={(event) => set({ [key]: event.target.value })} />
        ) : (
          <input {...common} type="text" inputMode={options.numeric ? "numeric" : undefined} onChange={(event) => set({ [key]: event.target.value })} />
        )}
        {problem && (
          <p className="error" id={`f-${key}-e`}>
            {problem}
          </p>
        )}
      </div>
    );
  };
  const date = (key: DateField, hint?: string) => {
    const problem = error(key);
    return (
      <div className="field" key={key}>
        <label htmlFor={`f-${key}`}>{labels[key]}</label>
        {hint && (
          <p className="hint" id={`f-${key}-h`}>
            {hint}
          </p>
        )}
        <input
          id={`f-${key}`}
          type="date"
          autoComplete="off"
          value={form[key]}
          aria-invalid={problem ? true : undefined}
          aria-describedby={[hint && `f-${key}-h`, problem && `f-${key}-e`].filter(Boolean).join(" ") || undefined}
          onChange={(event) => set({ [key]: event.target.value })}
        />
        {problem && (
          <p className="error" id={`f-${key}-e`}>
            {problem}
          </p>
        )}
      </div>
    );
  };
  function choice<T>(id: string, legend: string, options: readonly (readonly [string, T])[], value: T | undefined, onChange: (value: T) => void, message?: string) {
    return (
      <fieldset key={id} className="choice" aria-describedby={message ? `q-${id}-e` : undefined}>
        <legend className="legend">{legend}</legend>
        {options.map(([label, option]) => (
          <label key={label} className="check inline">
            <input type="radio" name={`q-${id}`} checked={value === option} aria-invalid={message ? true : undefined} onChange={() => onChange(option)} />
            <span>{label}</span>
          </label>
        ))}
        {message && (
          <p className="error" id={`q-${id}-e`}>
            {message}
          </p>
        )}
      </fieldset>
    );
  }
  const answer = (index: number, message: string) =>
    choice(
      `a${index}`,
      questions[index],
      YES_NO,
      form.answers[index],
      (value) => {
        setForm((current) => ({ ...current, answers: current.answers.map((old, at) => (at === index ? value : old)) }));
        set({});
      },
      tried.includes(index < 6 ? 0 : 1) && form.answers[index] === undefined ? message : undefined,
    );

  const list = (key: "homes" | "jobs", item: string, details: string, add: string) => {
    const change = (id: number, patch: Partial<Period>) => set({ [key]: form[key].map((row) => (row.id === id ? { ...row, ...patch } : row)) });
    const { errors, gaps } = periods[key];
    const uncovered = gaps.filter((gap) => gap.endsWith("uncovered period"));
    return (
      <div className="group" key={key}>
        <h3>{LISTS.find(([name]) => name === key)![1]}</h3>
        {form[key].map((row, index) => (
          <fieldset key={row.id} className="period">
            <legend className="legend">
              {item} {index + 1}
            </legend>
            <div className="dates">
              <div>
                <label htmlFor={`${key}-${row.id}-s`}>From</label>
                <input id={`${key}-${row.id}-s`} type="date" autoComplete="off" value={row.start} onChange={(event) => change(row.id, { start: event.target.value })} />
              </div>
              {!row.current && (
                <div>
                  <label htmlFor={`${key}-${row.id}-e`}>To</label>
                  <input id={`${key}-${row.id}-e`} type="date" autoComplete="off" value={row.end} onChange={(event) => change(row.id, { end: event.target.value })} />
                </div>
              )}
            </div>
            <label className="check">
              <input type="checkbox" checked={row.current} onChange={(event) => change(row.id, { current: event.target.checked, end: "" })} />
              <span>Up to the application date</span>
            </label>
            {key === "jobs" && (
              <label className="check">
                <input type="checkbox" checked={Boolean(row.unemployed)} onChange={(event) => change(row.id, { unemployed: event.target.checked, details: "" })} />
                <span>Not employed</span>
              </label>
            )}
            {!row.unemployed && (
              <>
                <label htmlFor={`${key}-${row.id}-d`}>{details}</label>
                <input {...FREE} id={`${key}-${row.id}-d`} type="text" value={row.details} onChange={(event) => change(row.id, { details: event.target.value })} />
              </>
            )}
            {form[key].length > 1 && (
              <button type="button" className="small" aria-label={`Remove ${item.toLowerCase()} ${index + 1}`} onClick={() => set({ [key]: form[key].filter((other) => other.id !== row.id) })}>
                Remove
              </button>
            )}
          </fieldset>
        ))}
        {errors.length > 0 && (
          <div className="warn" role="alert" id={`${key}-errors`} tabIndex={-1}>
            <ul>
              {errors.map((problem) => (
                <li key={problem}>{problem}</li>
              ))}
            </ul>
          </div>
        )}
        {errors.length === 0 && uncovered.length > 0 && (
          <div className="warn" role="status">
            <p>{uncovered[0]}</p>
          </div>
        )}
        <button type="button" onClick={() => set({ [key]: [...form[key], period(++nextId.current)] })}>
          {add}
        </button>
      </div>
    );
  };

  const save = async (format: "docx" | "pdf") => {
    if (result.status === "blocked") return;
    setBusy(true);
    setFailed(false);
    setStatus("");
    try {
      const options = pentruExport(blocks, TITLE);
      const blob = format === "docx" ? await buildDocx(...options) : await buildRehabilitationPdf(options[0], { ...options[1], rehabilitation: "en" });
      download(blob, `${fileName(result.status)}.${format}`);
      setStatus(format === "docx" ? "The Word file is ready to download." : "The PDF file is ready to download.");
    } catch {
      // No details are logged: the text must stay in this frame.
      setFailed(true);
    } finally {
      setBusy(false);
    }
  };

  const focusError = () => requestAnimationFrame(() => document.querySelector<HTMLElement>("[aria-invalid=true]")?.focus());
  const next = () => {
    setTried((current) => [...new Set([...current, step])]);
    if (step === 0) {
      if (!unsuitable(form)) setStep(1);
      else focusError();
    } else if (step === 1) {
      if (!wrong) setStep(2);
      else focusError();
    } else if (wrong) {
      // The dates of step 2 are compared with the application date only now.
      if (wrong.field === "date") focusError();
      else setStep(1);
    } else if (periods.homes.errors.length > 0 || periods.jobs.errors.length > 0)
      document.getElementById(`${periods.homes.errors.length > 0 ? "homes" : "jobs"}-errors`)?.focus();
    else if (result.gaps.length > 0) setShowGaps(true);
    else setStep(3);
  };

  const gapList = (
    <ul>
      {result.gaps.map((gap) => (
        <li key={gap}>{gap}</li>
      ))}
    </ul>
  );
  const note = result.note && (
    <div className={form.date && result.ref && form.date > result.ref ? "note" : "warn"} role="status">
      <p>{result.note}</p>
    </div>
  );

  const content = [
    <>
      {choice(
        "type",
        "What sentence was imposed?",
        TYPES.map(([value, label]) => [label, value] as const),
        form.type || undefined,
        // Another type of sentence makes the term and the way it was served meaningless.
        (type) => type !== form.type && set({ type, years: "", months: "", mode: "", deemed: undefined, start: "" }),
        tried.includes(0) && !form.type ? "Choose an answer." : undefined,
      )}
      {[0, 1, 2, 3, 4, 5].map((index) => answer(index, "Choose an answer."))}
      {byLaw ? (
        <div className="warn" role="status">
          <p>{unsuitable(form)}</p>
          <button type="button" onClick={() => goTo("automatic-rehabilitation")}>
            Read about automatic rehabilitation
          </button>
        </div>
      ) : (
        refused && (
          <div className="warn" role="status">
            <p>This form cannot determine the appropriate procedure for these circumstances. Ask for an individual review.</p>
            <button type="button" onClick={() => goTo("contact")}>
              Contact
            </button>
          </div>
        )
      )}
    </>,
    <>
      {text("court")}
      <label className="check" htmlFor="f-hand">
        <input id="f-hand" type="checkbox" checked={form.hand} onChange={(event) => set({ hand: event.target.checked, ...(event.target.checked ? { name: "", address: "" } : {}) })} />
        <span>I will add my name and address by hand after printing</span>
      </label>
      {!form.hand && [text("name"), text("address")]}
      {text("kind", { hint: "For example: Criminal judgment" })}
      {text("number")}
      {date("judgment")}
      {text("trial")}
      {text("file")}
      {text("how", { hint: "For example: No appeal filed, or appeal decision number and date" })}
      {date("final")}
      {text("offense")}
      {text("law")}
      <fieldset className="period">
        <legend className="legend">Length of the prison term</legend>
        <div className="dates">
          {text("years", { numeric: true })}
          {text("months", { numeric: true })}
        </div>
      </fieldset>
      {choice(
        "mode",
        labels.mode,
        MODES.map((mode) => [mode, mode] as const),
        form.mode || undefined,
        (mode) => set({ mode, deemed: undefined }),
      )}
      {form.mode === "Conditional release" && choice("deemed", DEEMED, YES_NO, form.deemed, (deemed) => set({ deemed }))}
      {date("start")}
      {text("proof")}
      {[6, 7, 8, 9].map((index) => answer(index, "Without an answer, the waiting period cannot be checked."))}
    </>,
    <>
      {date("date", "The waiting period and the intervals below are checked against this date. Without it, the document remains a draft for review.")}
      {form.date && note}
      <p className="note">List every period from the completion of the sentence to the application date, including time spent outside Romania.</p>
      {list("homes", "Residence", "Place of residence", "Add a residence")}
      {list("jobs", "Work period", "Employer and address", "Add a work period")}
      {(["basis", "math", "other", "costs", "civil", "info", "evidence", "attachments"] as const).map((key) => text(key, { rows: key === "basis" ? undefined : 3 }))}
      {showGaps && (
        <div className="warn" role="alert">
          <p>Missing or incomplete information</p>
          {gapList}
          <button type="button" onClick={() => setStep(3)}>
            Continue with a draft for review
          </button>
        </div>
      )}
    </>,
    <>
      {note}
      <p className="note">
        Check whether you committed another offense during the waiting period. Verify court costs and civil obligations. If you could not pay or compensation was waived, keep the
        evidence.
      </p>
      {result.status === "blocked" ? (
        <div className="warn" role="alert">
          {result.errors.map((problem) => (
            <p key={problem}>{problem}</p>
          ))}
        </div>
      ) : (
        <div className="preview-box" role="region" aria-label="Preview of the application">
          {blocks.map((block, index) => (
            <p key={index} className={block.style === "body" ? undefined : block.style}>
              {block.text}
            </p>
          ))}
        </div>
      )}
      <p className="note">No lawyer has reviewed this draft. It has not been filed. Check the facts and prepare the Romanian version before signing and filing.</p>
      {failed && (
        <div className="warn" role="alert">
          The document could not be created on this device. Your answers are still in the form and you can try again.
        </div>
      )}
      <p className="sr" role="status">
        {status}
      </p>
    </>,
  ];

  return (
    <main>
      <p className="step">
        Step {step + 1} of {STEPS.length}
      </p>
      <h2 ref={heading} tabIndex={-1}>
        {STEPS[step]}
      </h2>
      <div style={{ marginTop: 16 }}>{content[step]}</div>
      {confirm && (
        <div className="warn" role="alertdialog" aria-label="Clear all answers?">
          <p>Clear all answers?</p>
          <div className="row" style={{ marginTop: 0 }}>
            <button type="button" autoFocus onClick={reset}>
              Clear my answers
            </button>
            <button
              type="button"
              onClick={() => {
                setConfirm(false);
                clearButton.current?.focus();
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
      <div className="row">
        {step > 0 && (
          <button type="button" onClick={() => setStep(step - 1)}>
            Back
          </button>
        )}
        {step < 3 ? (
          <button type="button" className="primary" onClick={next}>
            Continue
          </button>
        ) : (
          (["docx", "pdf"] as const).map((format) => (
            <button key={format} type="button" className="download" disabled={busy || result.status === "blocked"} onClick={() => save(format)}>
              Download {draft ? "draft " : ""}
              {format === "docx" ? "Word" : "PDF"}
            </button>
          ))
        )}
        <button ref={clearButton} type="button" hidden={confirm} onClick={() => (started(form) ? setConfirm(true) : reset())}>
          Clear my answers
        </button>
      </div>
    </main>
  );
}
