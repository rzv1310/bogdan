import { buildRehabilitationPdf } from "@/generator/rehabilitation-pdf";
/**
 * Online rehabilitation request. It runs alone inside a sandboxed frame: no network, no
 * storage, no analytics. The answers live only in memory and are wiped on reset, when the
 * page is left and when it is restored from the bfcache. The page around it only learns the
 * frame height and which page anchor to scroll to.
 */
import { useCallback, useEffect, useRef, useState } from "react";
import {
  CONDITII,
  MODURI,
  MODEL_CERERE,
  PEDEPSE,
  TEXTE,
  areDate,
  campuriLipsa,
  cerereGoala,
  compuneCerere,
  intrebariRamase,
  perioada,
  potrivire,
  problemePerioade,
  verificaTermen,
  type CampText,
  type Cerere,
  type Perioada,
  type Potrivire,
} from "@/lib/executare/cerere";
import { pentruExport } from "@/lib/executare/documente";
import { durata, type Raspuns } from "@/lib/executare/filtre";
import { aziBucuresti } from "@/lib/plangeri/termen";
import { buildDocx, download } from "@/generator/export";

const PASI = ["Este potrivit acest model?", "Instanța și condamnarea", "Perioade și documente", "Verifică cererea"];
const DANU: [string, string][] = [["da", "Da"], ["nu", "Nu"], ["nustiu", "Nu știu"]];
/** Conditions of art. 168 Cod penal, listed for checking and never answered for the reader. */
const CONDITII_168 = [
  "Nu ai săvârșit o altă infracțiune în intervalul legal.",
  "Ai achitat integral cheltuielile de judecată.",
  "Ai îndeplinit obligațiile civile stabilite prin hotărâre.",
  "Dacă nu ai putut plăti sau partea civilă a renunțat la despăgubiri, ai documente care dovedesc situația.",
];
const tell = (message: Record<string, unknown>) => window.parent?.postMessage(message, "*");
const mergi = (value: string) => tell({ type: "reab-goto", value });

const LIBER = { autoComplete: "off", autoCorrect: "off", autoCapitalize: "off", spellCheck: false } as const;

export default function App() {
  const [pas, setPas] = useState(0);
  const [raspunsuri, setRaspunsuri] = useState<Potrivire>({});
  const [form, setForm] = useState<Cerere>(cerereGoala);
  const [incearca, setIncearca] = useState(false);
  const [arataLipsa, setArataLipsa] = useState(false);
  const [incearca2, setIncearca2] = useState(false);
  const [confirma, setConfirma] = useState(false);
  const [busy, setBusy] = useState(false);
  const [eroare, setEroare] = useState(false);
  const [status, setStatus] = useState("");
  const titlu = useRef<HTMLHeadingElement>(null);
  const id = useRef(1);

  const reset = useCallback(() => {
    setPas(0);
    setRaspunsuri({});
    setForm(cerereGoala());
    setIncearca(false);
    setArataLipsa(false);
    setIncearca2(false);
    setConfirma(false);
    setEroare(false);
    setStatus("");
  }, []);

  useEffect(() => {
    const report = () => tell({ type: "reab-height", value: Math.ceil(document.body.getBoundingClientRect().height) });
    const observer = new ResizeObserver(report);
    observer.observe(document.body);
    report();
    tell({ type: "reab-ready" });
    // Leaving the page or coming back from the bfcache always ends with an empty form.
    const onPageShow = (event: PageTransitionEvent) => event.persisted && reset();
    window.addEventListener("pagehide", reset);
    window.addEventListener("pageshow", onPageShow);
    return () => {
      observer.disconnect();
      window.removeEventListener("pagehide", reset);
      window.removeEventListener("pageshow", onPageShow);
    };
  }, [reset]);

  const prima = useRef(true);
  useEffect(() => {
    if (prima.current) {
      prima.current = false;
      return;
    }
    titlu.current?.focus({ preventScroll: true });
    mergi("completeaza-online");
  }, [pas]);

  const azi = aziBucuresti();
  const set = (patch: Partial<Cerere>) => {
    setForm((current) => ({ ...current, ...patch }));
    setArataLipsa(false);
    setStatus("");
  };
  const filtru = potrivire(raspunsuri);
  const potrivit = filtru.lipsa.length === 0 && !filtru.deDrept && filtru.motive.length === 0;
  const luni = durata(form.ani, form.luni);
  const pedeapsaMica = luni !== null && luni <= 24;
  const pedeapsaMare = luni !== null && luni > 360;
  const lipsa = campuriLipsa(form);
  const document_ = compuneCerere(form);
  const termen = verificaTermen(form);
  const proiect = lipsa.length > 0 || termen.stare !== "dupa";
  const perioade = {
    localitati: problemePerioade(form.localitati, form.executareData, form.data, azi),
    munca: problemePerioade(form.munca, form.executareData, form.data, azi),
  };
  const perioadeGresite = perioade.localitati.erori.length > 0 || perioade.munca.erori.length > 0;

  const text = (key: CampText, options: { hint?: string; rows?: number; label?: string } = {}) => {
    const common = {
      ...LIBER,
      id: `f-${key}`,
      value: form[key],
      "aria-describedby": options.hint ? `f-${key}-h` : undefined,
    };
    return (
      <div className="field" key={key}>
        <label htmlFor={`f-${key}`}>{options.label ?? TEXTE[key]}</label>
        {options.hint && (
          <p className="hint" id={`f-${key}-h`}>
            {options.hint}
          </p>
        )}
        {options.rows ? (
          <textarea {...common} rows={options.rows} onChange={(event) => set({ [key]: event.target.value })} />
        ) : (
          <input {...common} type="text" onChange={(event) => set({ [key]: event.target.value })} />
        )}
      </div>
    );
  };
  const data = (key: "dataHotarare" | "definitivareData" | "executareData" | "data", label: string, hint?: string) => {
    const problema = form[key] > azi && key !== "data" ? "Data este în viitor. Verifică documentul." : "";
    return (
      <div className="field" key={key}>
        <label htmlFor={`f-${key}`}>{label}</label>
        {hint && <p className="hint">{hint}</p>}
        <input
          id={`f-${key}`}
          type="date"
          autoComplete="off"
          value={form[key]}
          aria-invalid={problema ? true : undefined}
          aria-describedby={problema ? `f-${key}-e` : undefined}
          onChange={(event) => set({ [key]: event.target.value })}
        />
        {problema && (
          <p className="error" id={`f-${key}-e`}>
            {problema}
          </p>
        )}
      </div>
    );
  };
  const alegere = (key: string, legend: string, optiuni: [string, string][]) => {
    const gresit = incearca && !raspunsuri[key];
    return (
      <fieldset key={key} className="choice" aria-describedby={gresit ? `q-${key}-e` : undefined}>
        <legend className="legend">{legend}</legend>
        {optiuni.map(([value, label]) => (
          <label key={value} className="check inline">
            <input
              type="radio"
              name={`q-${key}`}
              checked={raspunsuri[key] === value}
              aria-invalid={gresit ? true : undefined}
              onChange={() => setRaspunsuri((current) => ({ ...current, [key]: value }))}
            />
            <span>{label}</span>
          </label>
        ))}
        {gresit && (
          <p className="error" id={`q-${key}-e`}>
            Alege un răspuns.
          </p>
        )}
      </fieldset>
    );
  };

  const lista = (key: "localitati" | "munca", eticheta: string, detaliu: string, adauga: string) => {
    const change = (rand: number, patch: Partial<Perioada>) =>
      set({ [key]: form[key].map((item) => (item.id === rand ? { ...item, ...patch } : item)) });
    const { erori, avertismente } = perioade[key];
    return (
      <div className="group">
        <h3>{TEXTE[key]}</h3>
        {form[key].map((item, index) => (
          <fieldset key={item.id} className="period">
            <legend className="legend">
              {eticheta} {index + 1}
            </legend>
            <div className="dates">
              <div>
                <label htmlFor={`${key}-${item.id}-i`}>De la</label>
                <input id={`${key}-${item.id}-i`} type="date" autoComplete="off" value={item.inceput} onChange={(event) => change(item.id, { inceput: event.target.value })} />
              </div>
              {!item.prezent && (
                <div>
                  <label htmlFor={`${key}-${item.id}-s`}>Până la</label>
                  <input id={`${key}-${item.id}-s`} type="date" autoComplete="off" value={item.sfarsit} onChange={(event) => change(item.id, { sfarsit: event.target.value })} />
                </div>
              )}
            </div>
            <label className="check">
              <input type="checkbox" checked={item.prezent} onChange={(event) => change(item.id, { prezent: event.target.checked, sfarsit: "" })} />
              <span>Până la data cererii</span>
            </label>
            {key === "munca" && (
              <label className="check">
                <input type="checkbox" checked={Boolean(item.faraServiciu)} onChange={(event) => change(item.id, { faraServiciu: event.target.checked })} />
                <span>Perioadă fără serviciu</span>
              </label>
            )}
            <label htmlFor={`${key}-${item.id}-d`}>{item.faraServiciu ? "Situația în această perioadă (opțional)" : detaliu}</label>
            <input {...LIBER} id={`${key}-${item.id}-d`} type="text" value={item.detaliu} onChange={(event) => change(item.id, { detaliu: event.target.value })} />
            {form[key].length > 1 && (
              <button type="button" className="small" aria-label={`Elimină ${eticheta.toLowerCase()} ${index + 1}`} onClick={() => set({ [key]: form[key].filter((other) => other.id !== item.id) })}>
                Elimină
              </button>
            )}
          </fieldset>
        ))}
        {erori.length > 0 && (
          <div className="warn" role="alert" id={`${key}-erori`} tabIndex={-1}>
            <p>Corectează perioadele pentru a continua:</p>
            <ul>
              {erori.map((problema) => (
                <li key={problema}>{problema}</li>
              ))}
            </ul>
          </div>
        )}
        {avertismente.length > 0 && (
          <div className="warn" role="status">
            <ul>
              {avertismente.map((problema) => (
                <li key={problema}>{problema}</li>
              ))}
            </ul>
          </div>
        )}
        <button type="button" onClick={() => set({ [key]: [...form[key], perioada(++id.current)] })}>
          {adauga}
        </button>
      </div>
    );
  };

  const exporta = async (format: "docx" | "pdf") => {
    setBusy(true);
    setEroare(false);
    setStatus("");
    try {
      const options = pentruExport(document_, MODEL_CERERE.title);
      const blob = format === "docx" ? await buildDocx(...options) : await buildRehabilitationPdf(options[0], { ...options[1], rehabilitation: "ro" });
      download(blob, `${proiect ? "proiect-pentru-verificare-" : ""}cerere-reabilitare.${format}`);
      setStatus(format === "docx" ? "Fișierul Word a fost pregătit pentru descărcare." : "Fișierul PDF a fost pregătit pentru descărcare.");
    } catch {
      // No details are logged: the text must stay in this frame.
      setEroare(true);
    } finally {
      setBusy(false);
    }
  };

  const continua = () => {
    if (pas === 0) {
      setIncearca(true);
      if (potrivit) setPas(1);
      else if (filtru.motive.length === 0 && !filtru.deDrept)
        requestAnimationFrame(() => document.querySelector<HTMLElement>("[aria-invalid=true]")?.focus());
    } else if (pas === 1) {
      setIncearca2(true);
      if (!pedeapsaMica && !pedeapsaMare) setPas(2);
      else document.getElementById("f-ani")?.focus();
    } else if (perioadeGresite) document.getElementById(`${perioade.localitati.erori.length > 0 ? "localitati" : "munca"}-erori`)?.focus();
    else if (lipsa.length > 0) setArataLipsa(true);
    else setPas(3);
  };

  const listaLipsa = (
    <ul>
      {lipsa.map((key) => (
        <li key={key}>{TEXTE[key]}</li>
      ))}
    </ul>
  );

  const mesajTermen = (
    <div className={termen.stare === "dupa" ? "note" : "warn"} role="status">
      <p>{termen.mesaj}</p>
      {termen.motive.length > 0 && (
        <ul>
          {termen.motive.map((motiv) => (
            <li key={motiv}>{motiv}</li>
          ))}
        </ul>
      )}
    </div>
  );

  const continut = [
    <>
      {alegere("pedeapsa", "Ce pedeapsă s-a aplicat?", PEDEPSE)}
      {CONDITII.map((item) => alegere(item.id, item.text, DANU))}
      {filtru.deDrept && (
        <div className="warn" role="status">
          <p>Pentru această pedeapsă, reabilitarea intervine, de regulă, de drept. Ea se produce la împlinirea termenului, dacă sunt îndeplinite condițiile, fără o cerere de reabilitare judecătorească. Modelul de cerere judecătorească nu este potrivit.</p>
          <button type="button" onClick={() => mergi("reabilitare-de-drept")}>
            Citește despre reabilitarea de drept
          </button>
        </div>
      )}
      {!filtru.deDrept && filtru.motive.length > 0 && (
        <div className="warn" role="status">
          <p>Situația trebuie verificată individual înainte de completare.</p>
          <ul>
            {filtru.motive.map((motiv) => (
              <li key={motiv}>{motiv}</li>
            ))}
          </ul>
          <div className="row">
            <button type="button" onClick={() => mergi("contact")}>
              Discută cu avocatul
            </button>
            <button type="button" onClick={() => mergi("model-cerere")}>
              Vezi modelul necompletat
            </button>
          </div>
        </div>
      )}
    </>,
    <>
      {text("instanta", { hint: "Instanța care a judecat în primă instanță sau instanța corespunzătoare de la domiciliu." })}
      <label className="check" htmlFor="f-deMana">
        <input id="f-deMana" type="checkbox" checked={form.deMana} onChange={(event) => set({ deMana: event.target.checked, ...(event.target.checked ? { nume: "", domiciliu: "" } : {}) })} />
        <span>Voi completa datele personale de mână, după tipărire</span>
      </label>
      {form.deMana ? <p className="note">Numele și domiciliul rămân linii necompletate în document.</p> : [text("nume"), text("domiciliu")]}
      {text("hotarare", { hint: "De exemplu: Sentința penală." })}
      {text("numarHotarare")}
      {data("dataHotarare", TEXTE.dataHotarare)}
      {text("instantaFond")}
      {text("dosar")}
      {text("definitivareMod", { hint: "De exemplu: neapelare sau decizia instanței de apel, cu numărul ei." })}
      {data("definitivareData", TEXTE.definitivareData)}
      {text("fapta")}
      {text("incadrare", { hint: "Articolul din hotărâre." })}
      <fieldset className="period">
        <legend className="legend">Pedeapsa cu închisoarea</legend>
        <div className="dates">
          {(["ani", "luni"] as const).map((key) => (
            <div key={key}>
              <label htmlFor={`f-${key}`}>{key === "ani" ? "Ani" : "Luni (0-11)"}</label>
              <input {...LIBER} id={`f-${key}`} type="text" inputMode="numeric" value={form[key]} aria-invalid={pedeapsaMica || pedeapsaMare || undefined} aria-describedby="f-pedeapsa-e" onChange={(event) => set({ [key]: event.target.value })} />
            </div>
          ))}
        </div>
        <p id="f-pedeapsa-e" className="error">
          {pedeapsaMica
            ? "La primul pas ai ales o pedeapsă mai mare de 2 ani. Durata introdusă nu se potrivește."
            : pedeapsaMare
              ? "Durata depășește maximul general de 30 de ani."
              : (form.ani || form.luni) && luni === null
                ? "Completează ambele câmpuri cu numere întregi, cu luni între 0 și 11."
                : ""}
        </p>
      </fieldset>
      <fieldset className="choice">
        <legend className="legend">{TEXTE.executareMod}</legend>
        {MODURI.map(([value, label]) => (
          <label key={value} className="check inline">
            <input type="radio" name="mod" checked={form.mod === value} onChange={() => set({ mod: value, executareMod: "" })} />
            <span>{label}</span>
          </label>
        ))}
      </fieldset>
      {form.mod === "alt" && text("executareMod", { label: "Descrie modul de executare" })}
      {data(
        "executareData",
        TEXTE.executareData,
        form.mod === "conditionata"
          ? "Scrie data la care pedeapsa se consideră executată, adică expirarea termenului de supraveghere de după liberare, nu ziua ieșirii din penitenciar."
          : "Data la care s-a încheiat executarea pedepsei. Pentru suspendarea sub supraveghere, termenul curge de la expirarea supravegherii, dar reabilitarea este de drept și acest formular nu se folosește.",
      )}
      {form.executareData && form.definitivareData && form.executareData < form.definitivareData && (
        <div className="warn" role="status">Data încheierii executării este anterioară rămânerii definitive. Verifică documentele.</div>
      )}
      {text("executareDovada", { hint: "Documentul care confirmă data." })}
      <div className="group">
        <h3>Verificarea termenului</h3>
        {intrebariRamase(form).map((item) => {
          const gresit = incearca2 && !form.verificare[item.id];
          return (
            <fieldset key={item.id} className="choice" aria-describedby={gresit ? `v-${item.id}-e` : undefined}>
              <legend className="legend">{item.text}</legend>
              {DANU.map(([value, label]) => (
                <label key={value} className="check inline">
                  <input
                    type="radio"
                    name={`v-${item.id}`}
                    checked={form.verificare[item.id] === value}
                    onChange={() => set({ verificare: { ...form.verificare, [item.id]: value as Raspuns } })}
                  />
                  <span>{label}</span>
                </label>
              ))}
              {gresit && (
                <p className="hint" id={`v-${item.id}-e`}>
                  Fără răspuns, termenul nu poate fi verificat.
                </p>
              )}
            </fieldset>
          );
        })}
      </div>
    </>,
    <>
      {data("data", TEXTE.data, "Față de această dată se verifică termenul și perioadele de mai jos. Dacă o lași necompletată, documentul rămâne proiect pentru verificare.")}
      {form.data && mesajTermen}
      <p className="note">Listele acoperă, de regulă, perioada de la încheierea executării până la depunerea cererii. Include și perioadele fără serviciu.</p>
      {lista("localitati", "Localitatea", "Localitatea", "Adaugă o localitate")}
      {lista("munca", "Perioada de muncă", "Angajatorul și adresa lui", "Adaugă o perioadă de muncă")}
      {text("temei", { hint: "De exemplu: articolul aplicabil și termenul în ani." })}
      {text("calcul", { rows: 3, hint: "Data de la care pornește termenul și cum ai calculat." })}
      {text("alteFapte", { rows: 3, hint: "Scrie situația reală. Formularul nu completează nicio declarație în locul tău." })}
      {text("cheltuieli", { rows: 3, hint: "Sume, plăți și dovezi." })}
      {text("civile", { rows: 3, hint: "Sume, plăți și dovezi, imposibilitatea justificată de plată sau renunțarea părții civile." })}
      {text("informatii", { rows: 3, label: "Informații suplimentare (opțional)" })}
      {text("probe", { rows: 3 })}
      {text("anexe", { rows: 3, hint: "Enumeră documentele pe care le vei depune. Aici nu se încarcă fișiere." })}
      {arataLipsa && (
        <div className="warn" role="alert">
          <p>Mai sunt câmpuri necompletate:</p>
          {listaLipsa}
          <button type="button" onClick={() => setPas(3)}>
            Continuă cu un proiect pentru verificare
          </button>
        </div>
      )}
    </>,
    <>
      {lipsa.length > 0 && (
        <div className="warn" role="status">
          <p>
            <strong>Proiect pentru verificare.</strong> Documentul este marcat vizibil și cuprinde lista câmpurilor lipsă:
          </p>
          {listaLipsa}
        </div>
      )}
      {mesajTermen}
      {proiect && lipsa.length === 0 && <p className="note">Poți descărca numai un document marcat „Proiect pentru verificare”.</p>}
      <div className="note">
        <p>Înainte de depunere, verifică în acte și condițiile din art. 168 Cod penal:</p>
        <ul>
          {CONDITII_168.map((conditie) => (
            <li key={conditie}>{conditie}</li>
          ))}
        </ul>
      </div>
      <div className="preview-box" role="region" aria-label="Previzualizarea cererii">
        {document_.map((bloc, index) => (
          <p key={index} className={bloc.style === "body" ? undefined : bloc.style}>
            {bloc.text}
          </p>
        ))}
      </div>
      <p className="note">Proiectul nu a fost verificat de avocat și nu a fost transmis instanței. Verifică textul, semnează-l și depune-l împreună cu anexele.</p>
      {eroare && (
        <div className="warn" role="alert">
          Documentul nu a putut fi generat pe acest dispozitiv. Răspunsurile au rămas în formular și poți încerca din nou.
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
        Pasul {pas + 1} din {PASI.length}
      </p>
      <h2 ref={titlu} tabIndex={-1}>
        {PASI[pas]}
      </h2>
      <div style={{ marginTop: 16 }}>{continut[pas]}</div>
      {confirma && (
        <div className="warn" role="alertdialog" aria-label="Confirmare">
          <p>Ștergi toate răspunsurile? Fișierele descărcate rămân pe dispozitiv.</p>
          <div className="row" style={{ marginTop: 0 }}>
            <button type="button" onClick={reset}>
              Da, șterge datele
            </button>
            <button type="button" onClick={() => setConfirma(false)}>
              Rămân aici
            </button>
          </div>
        </div>
      )}
      <div className="row">
        {pas > 0 && (
          <button type="button" onClick={() => setPas(pas - 1)}>
            Înapoi
          </button>
        )}
        {pas < 3 ? (
          <button type="button" className="primary" onClick={continua}>
            Continuă
          </button>
        ) : (
          <>
            <button type="button" className="download" disabled={busy} onClick={() => exporta("docx")}>
              {proiect ? "Descarcă proiectul Word" : "Descarcă Word"}
            </button>
            <button type="button" className="download" disabled={busy} onClick={() => exporta("pdf")}>
              {proiect ? "Descarcă proiectul PDF" : "Descarcă PDF"}
            </button>
          </>
        )}
        <button type="button" onClick={() => (areDate(form) || Object.keys(raspunsuri).length > 0 ? setConfirma(true) : reset())}>
          Șterge datele
        </button>
      </div>
    </main>
  );
}
