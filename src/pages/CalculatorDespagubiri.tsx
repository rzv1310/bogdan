import React, { useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import { useResourceSEO } from "@/hooks/useResourceSEO";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import {
  Calculator,
  ShieldCheck,
  FileText,
  HeartPulse,
  BadgeInfo,
  Download,
  RefreshCw,
  ArrowRight,
  CheckCircle2,
  Phone,
} from "lucide-react";
import { Button } from "@/components/ui/button";

import { Tooltip, TooltipContent, TooltipTrigger, TooltipProvider } from "@/components/ui/tooltip";
import { useIsMobile } from "@/hooks/use-mobile";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import type { CompensationEstimateData } from "@/components/pdf/CompensationEstimatePDF";

import ServicesQuickLinks from "@/components/ServicesQuickLinks";
import LawyerBioBlock from "@/components/services/LawyerBioBlock";
import GoogleReviewStars from "@/components/services/GoogleReviewStars";
// Helper: currency formatter RON
const fmtRON = (n: number) =>
  new Intl.NumberFormat("ro-RO", {
    style: "currency",
    currency: "RON",
    maximumFractionDigits: 0,
  }).format(Math.max(0, Math.round((n as number) || 0)));

const clampNum = (v: number | string, min = 0, max = 1e12) => {
  const n = Number(v);
  if (Number.isNaN(n)) return 0;
  return Math.min(Math.max(n, min), max);
};

const deliverPdf = async (blob: Blob) => {
  const filename = "estimare-despagubiri.pdf";
  const file = new File([blob], filename, { type: "application/pdf" });
  const touch = window.matchMedia("(pointer: coarse)").matches;

  if (touch && navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file], title: "Estimare orientativă despăgubiri" });
      return;
    } catch (error) {
      if ((error as DOMException).name === "AbortError") return;
    }
  }

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 30_000);
};

type InputRowProps = {
  label: string;
  hint?: string;
  children: React.ReactNode;
};

const InputRow: React.FC<InputRowProps> = ({ label, children, hint }) => (
  <div className="grid grid-cols-1 md:grid-cols-3 items-start gap-2 py-2">
    <label className="text-sm md:text-base font-medium text-zinc-800 pt-2">{label}</label>
    <div className="md:col-span-2 flex flex-col gap-1">
      {children}
      {hint && <p className="text-xs text-zinc-500">{hint}</p>}
    </div>
  </div>
);

const Card: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({
  children,
  className = "",
  ...props
}) => (
  <div {...props} className={cn("rounded-2xl shadow-lg bg-white p-5 md:p-7", className)}>{children}</div>
);

export default function CalculatorDespagubiri() {
  useResourceSEO({
    keywords: "calculator despagubiri, despagubiri accident rutier, daune morale si materiale",
    title: "Calculator despăgubiri | Avocat Bogdan Lamatic",
    description: "Estimează orientativ despăgubirile pentru accidente sau agresiuni. Calculează daunele materiale și morale în lei și descarcă estimarea în PDF.",
    canonical: "/calculator-despagubiri",
    locale: "ro_RO",
    alternates: { ro: "/calculator-despagubiri", en: "/en/compensation-calculator", xDefault: "/calculator-despagubiri" },
  });

  const [eventType, setEventType] = useState("accident"); // accident | agresiune | altul
  const [ittDays, setIttDays] = useState(0); // zile îngrijiri medicale/ITT
  const [hospDays, setHospDays] = useState(0); // zile spitalizare
  const [disability, setDisability] = useState(0); // % invaliditate permanentă
  const [age, setAge] = useState(35);
  const [psych, setPsych] = useState(3); // 1..5
  const [netIncome, setNetIncome] = useState(5000);
  const [monthsOff, setMonthsOff] = useState(0);
  const [medCosts, setMedCosts] = useState(0);
  const [travelCare, setTravelCare] = useState(0);
  const [otherCosts, setOtherCosts] = useState(0);
  const [victimFault, setVictimFault] = useState(0); // %
  const [cap, setCap] = useState(0); // opțional, plafon poliță (RON)
  const [showResults, setShowResults] = useState(false); // control results visibility
  const [pdfLoading, setPdfLoading] = useState(false);
  const [pdfError, setPdfError] = useState(false);
  const isMobile = useIsMobile();

  const reset = () => {
    setEventType("accident");
    setIttDays(0);
    setHospDays(0);
    setDisability(0);
    setAge(35);
    setPsych(3);
    setNetIncome(5000);
    setMonthsOff(0);
    setMedCosts(0);
    setTravelCare(0);
    setOtherCosts(0);
    setVictimFault(0);
    setCap(0);
    setShowResults(false); // hide results on reset
  };

  const calculate = () => {
    setShowResults(true); // show results when calculate is clicked
    setPdfError(false);
  };

  const downloadEstimate = async () => {
    if (!showResults || pdfLoading) return;

    const snapshot: CompensationEstimateData = {
      generatedAt: new Date().toISOString(),
      eventType,
      ittDays,
      hospDays,
      disability,
      age,
      psych,
      netIncome,
      monthsOff,
      medCosts,
      travelCare,
      otherCosts,
      victimFault,
      cap,
      material,
      lostWages,
      morale,
      gross,
      net,
      low,
      high,
      typeFactor,
      ageFactor,
    };

    setPdfLoading(true);
    setPdfError(false);

    try {
      const [{ pdf }, { default: CompensationEstimatePDF }] = await Promise.all([
        import("@react-pdf/renderer"),
        import("@/components/pdf/CompensationEstimatePDF"),
      ]);
      const blob = await pdf(<CompensationEstimatePDF data={snapshot} />).toBlob();
      await deliverPdf(blob);
    } catch {
      setPdfError(true);
    } finally {
      setPdfLoading(false);
    }
  };

  const { material, lostWages, morale, gross, net, low, high, typeFactor, ageFactor } = useMemo(() => {
    const _med = clampNum(medCosts);
    const _travel = clampNum(travelCare);
    const _other = clampNum(otherCosts);
    const _lost = clampNum(netIncome) * clampNum(monthsOff);

    const material = _med + _travel + _other + _lost;

    // Morale (orientativ, NON-oficial). Formula euristică cu factori de severitate.
    let morale = 3000;
    morale += 200 * clampNum(ittDays, 0, 3650); // 200 RON / zi ITT
    morale += 500 * clampNum(hospDays, 0, 365); // 500 RON / zi spital
    morale += 80000 * (clampNum(disability, 0, 100) / 100); // până la ~80.000 RON pt. 100%
    morale += 3000 * clampNum(psych, 1, 5); // impact psihologic 1..5

    const typeFactor = eventType === "agresiune" ? 1.1 : eventType === "accident" ? 1.0 : 1.0;
    const ageFactor = age < 18 ? 1.2 : age <= 35 ? 1.1 : age <= 60 ? 1.0 : 0.9;
    morale *= typeFactor * ageFactor;

    const gross = material + morale;
    const adj = gross * (1 - clampNum(victimFault, 0, 100) / 100);
    const net = cap > 0 ? Math.min(adj, cap) : adj;

    return {
      material,
      lostWages: _lost,
      morale,
      gross,
      net,
      low: net * 0.8,
      high: net * 1.2,
      typeFactor,
      ageFactor,
    };
  }, [
    medCosts,
    travelCare,
    otherCosts,
    netIncome,
    monthsOff,
    ittDays,
    hospDays,
    disability,
    psych,
    eventType,
    age,
    victimFault,
    cap,
  ]);

  return (
    <div className="min-h-screen bg-zinc-50">
      <div className="mx-auto max-w-6xl px-4 py-8 md:py-12 flex flex-col">

        {/* Hero */}
        <section className="grid grid-cols-1 gap-6 items-start mb-10">
          <div>
            <div className="h-[30px]" aria-hidden="true" />
            <h1 className="text-2xl font-semibold">
              Calculator despăgubiri victime accidente
            </h1>
            <p className="mt-3 text-zinc-700">
              Sunt Bogdan Lamatic, avocat în Baroul București. Reprezint victimele în procese penale și obțin despăgubiri pentru accidente rutiere, vătămări corporale și accidente de muncă. Sunt recunoscut de Legal 500 ca Next Generation Partner (White-Collar Crime).
            </p>
            <ul className="mt-4 grid gap-2 text-zinc-700">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-5 h-5 mt-0.5 text-accent" /> Strategie penal + civil (parte vătămată / parte civilă)
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-5 h-5 mt-0.5 text-accent" /> Negociere și litigii cu asiguratorii (RCA)
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-5 h-5 mt-0.5 text-accent" /> Expertize medico-legale și accidentologice
              </li>
            </ul>
            <div className="mt-4">
              <Button asChild variant="premium" size="lg" className="border border-hero-foreground" aria-label="Sună acum">
                <a href="tel:+40745506443">
                  <span className="inline-flex items-center gap-2"><Phone className="w-5 h-5" /> Sună acum</span>
                </a>
              </Button>
            </div>
          </div>
          <div>
            <Card className="bg-[#faf0e6]">
              <div className="flex items-center gap-2 mb-3">
                <Calculator className="w-5 h-5" />
                <h2 className="text-xl font-semibold">Calculator despăgubiri</h2>
              </div>
              <p className="text-sm text-zinc-600 mb-4 flex items-start gap-2">
                <BadgeInfo className="w-4 h-4 mt-0.5" /> Estimare neoficială, în scop informativ. Sumele reale depind de probe, încadrare juridică și practică judiciară.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card className="p-0 shadow-none bg-transparent">
                  <div className="divide-y">
                    <InputRow label="Tip eveniment" hint="Alege scenariul cel mai apropiat">
                      <div className="flex gap-2">
                        {[
                          { id: "accident", label: "Accident rutier" },
                          { id: "agresiune", label: "Agresiune" },
                          { id: "altul", label: "Altul" },
                        ].map((opt) => (
                          <button
                            key={opt.id}
                            onClick={() => setEventType(opt.id)}
                            className={`px-3 py-1.5 rounded-full border text-sm ${
                              eventType === opt.id
                                ? "bg-accent text-accent-foreground border-accent"
                                : "bg-white text-zinc-700"
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </InputRow>

                    <InputRow label="Zile îngrijiri medicale (ITT)">
                      <input
                        type="number"
                        min={0}
                        className="w-full rounded-xl border bg-white p-2"
                        value={ittDays}
                        onChange={(e) => setIttDays(clampNum(e.target.value, 0, 3650))}
                      />
                    </InputRow>
                    <InputRow label="Zile spitalizare">
                      <input
                        type="number"
                        min={0}
                        className="w-full rounded-xl border bg-white p-2"
                        value={hospDays}
                        onChange={(e) => setHospDays(clampNum(e.target.value, 0, 365))}
                      />
                    </InputRow>
                    <InputRow label="Invaliditate permanentă (%)">
                      <input
                        type="number"
                        min={0}
                        max={100}
                        className="w-full rounded-xl border bg-white p-2"
                        value={disability}
                        onChange={(e) => setDisability(clampNum(e.target.value, 0, 100))}
                      />
                    </InputRow>
                    <InputRow label="Vârsta victimei">
                      <input
                        type="number"
                        min={1}
                        className="w-full rounded-xl border bg-white p-2"
                        value={age}
                        onChange={(e) => setAge(clampNum(e.target.value, 1, 120))}
                      />
                    </InputRow>
                    <InputRow label="Impact psihologic (1=mic · 5=major)">
                      <input
                        type="range"
                        min={1}
                        max={5}
                        step={1}
                        className="w-full bg-white accent-[hsl(var(--accent))]"
                        value={psych}
                        onChange={(e) => setPsych(clampNum(e.target.value, 1, 5))}
                      />
                      <div className="text-xs text-zinc-600">Nivel selectat: {psych}</div>
                    </InputRow>
                  </div>
                </Card>

                <Card className="p-0 shadow-none bg-transparent">
                  <div className="divide-y">
                    <InputRow label="Venit net lunar (RON)">
                      <input
                        type="number"
                        min={0}
                        className="w-full rounded-xl border bg-white p-2"
                        value={netIncome}
                        onChange={(e) => setNetIncome(clampNum(e.target.value, 0, 1e7))}
                      />
                    </InputRow>
                    <InputRow label="Luni incapacitate muncă">
                      <input
                        type="number"
                        min={0}
                        className="w-full rounded-xl border bg-white p-2"
                        value={monthsOff}
                        onChange={(e) => setMonthsOff(clampNum(e.target.value, 0, 120))}
                      />
                    </InputRow>
                    <InputRow label="Cheltuieli medicale (RON)">
                      <input
                        type="number"
                        min={0}
                        className="w-full rounded-xl border bg-white p-2"
                        value={medCosts}
                        onChange={(e) => setMedCosts(clampNum(e.target.value, 0, 1e9))}
                      />
                    </InputRow>
                    <InputRow label="Transport & îngrijire (RON)">
                      <input
                        type="number"
                        min={0}
                        className="w-full rounded-xl border bg-white p-2"
                        value={travelCare}
                        onChange={(e) => setTravelCare(clampNum(e.target.value, 0, 1e9))}
                      />
                    </InputRow>
                    <InputRow label="Alte cheltuieli (RON)">
                      <input
                        type="number"
                        min={0}
                        className="w-full rounded-xl border bg-white p-2"
                        value={otherCosts}
                        onChange={(e) => setOtherCosts(clampNum(e.target.value, 0, 1e9))}
                      />
                    </InputRow>
                    <InputRow
                      label="Cota de vinovăție a victimei (%)"
                      hint="Dacă există o culpă concurentă a victimei"
                    >
                      <input
                        type="number"
                        min={0}
                        max={100}
                        className="w-full rounded-xl border bg-white p-2"
                        value={victimFault}
                        onChange={(e) => setVictimFault(clampNum(e.target.value, 0, 100))}
                      />
                    </InputRow>
                    <InputRow
                      label="Plafon poliță (RON) - opțional"
                      hint="Dacă îl cunoști, introdu limita RCA; estimarea va fi plafonată"
                    >
                      <input
                        type="number"
                        min={0}
                        className="w-full rounded-xl border bg-white p-2"
                        value={cap}
                        onChange={(e) => setCap(clampNum(e.target.value, 0, 1e12))}
                      />
                    </InputRow>
                  </div>
                </Card>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={reset}
                  className="inline-flex items-center gap-2 rounded-2xl px-4 py-2 border"
                >
                  <RefreshCw className="w-4 h-4" /> Resetează
                </button>
                <button
                  type="button"
                  onClick={calculate}
                  className="inline-flex items-center gap-2 rounded-2xl px-4 py-2 bg-accent text-accent-foreground hover:bg-accent/90"
                >
                  Calculează <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={downloadEstimate}
                  disabled={!showResults || pdfLoading}
                  title={!showResults ? "Apasă mai întâi Calculează" : undefined}
                  className="inline-flex items-center gap-2 rounded-2xl px-4 py-2 border md:ml-auto disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {pdfLoading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
                  {pdfLoading ? "Se generează PDF-ul..." : "Descarcă estimarea (PDF)"}
                </button>
              </div>
              {pdfError && (
                <p className="mt-2 text-sm text-destructive" role="alert">
                  PDF-ul nu a putut fi generat. Încearcă din nou.
                </p>
              )}
            </Card>
          </div>
        </section>

        {/* Results */}
        {showResults && (
          <section id="rezultat" className="grid md:grid-cols-3 gap-6 mb-12">
            <Card className="md:col-span-2">
              <div className="flex items-center gap-2 mb-2">
                <ShieldCheck className="w-5 h-5" />
                <h3 className="text-lg font-semibold">Rezultat estimativ</h3>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="rounded-xl bg-zinc-50 p-4">
                  <div className="text-sm text-zinc-600">Total despăgubiri (interval)</div>
                  <div className="text-2xl font-bold">
                    {fmtRON(low)} - {fmtRON(high)}
                  </div>
                </div>
                <div className="rounded-xl bg-zinc-50 p-4">
                  <div className="text-sm text-zinc-600 flex items-center gap-2">
                    Estimare
                    {isMobile ? (
                      <Popover>
                        <PopoverTrigger asChild>
                          <button type="button" aria-label="Informații estimare" className="inline-flex">
                            <BadgeInfo className="w-4 h-4 text-accent" />
                          </button>
                        </PopoverTrigger>
                        <PopoverContent className="max-w-xs text-sm">
                          Daune materiale + morale, ajustate cu procentul de vinovăție și plafonate la limita poliței (dacă există).
                        </PopoverContent>
                      </Popover>
                    ) : (
                      <TooltipProvider delayDuration={300}>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <BadgeInfo className="w-4 h-4 text-accent" aria-label="Informații estimare" />
                          </TooltipTrigger>
                          <TooltipContent>
                            Daune materiale + morale, ajustate cu procentul de vinovăție și plafonate la limita poliței (dacă există).
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    )}
                  </div>
                  <div className="text-2xl font-bold">{fmtRON(net)}</div>
                  {!isMobile && (
                    <div className="text-xs text-zinc-500 mt-1">Valoare de referință; intervalul din stânga este ±20% față de aceasta.</div>
                  )}
                </div>
              </div>

              <div className="mt-4 grid md:grid-cols-3 gap-4 text-sm">
                <div className="rounded-xl border p-3">
                  <div className="font-semibold mb-1">Daune materiale</div>
                  <ul className="space-y-1 text-zinc-700">
                    <li>
                      Cheltuieli medicale + transport + alte: <strong>{fmtRON(medCosts + travelCare + otherCosts)}</strong>
                    </li>
                    <li>
                      Venituri pierdute: <strong>{fmtRON(lostWages)}</strong>
                    </li>
                    <li>
                      Subtotal: <strong>{fmtRON(material)}</strong>
                    </li>
                  </ul>
                </div>
                <div className="rounded-xl border p-3">
                  <div className="font-semibold mb-1">Daune morale (orientativ)</div>
                  <ul className="space-y-1 text-zinc-700">
                    <li>ITT: {ittDays} zile · Spital: {hospDays} zile</li>
                    <li>Invaliditate: {disability}% · Impact: {psych}/5</li>
                    <li>
                      Estimare: <strong>{fmtRON(morale)}</strong>
                    </li>
                  </ul>
                </div>
                <div className="rounded-xl border p-3">
                  <div className="font-semibold mb-1">Ajustări</div>
                  <ul className="space-y-1 text-zinc-700">
                    <li>Culpă victimă: {victimFault}%</li>
                    <li>Plafon poliță: {cap > 0 ? fmtRON(cap) : "-"}</li>
                  </ul>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                <a
                  href="mailto:contact@avocatpenalbucuresti.ro"
                  className="inline-flex items-center gap-2 rounded-2xl px-4 py-2 bg-accent text-accent-foreground hover:bg-accent/90"
                >
                  Trimite-mi pentru evaluare <ArrowRight className="w-4 h-4" />
                </a>
              </div>

              <p className="mt-4 text-xs text-zinc-500">
                Disclaimer: Acest calculator oferă o estimare orientativă, neavând caracter oficial sau de consultanță juridică. Sumele reale depind de probe (acte medicale, expertize), încadrări juridice, culpa părților, limite de răspundere ale asiguratorului și practica instanțelor/ASF. Pentru un calcul exact este necesară analiză individuală.
              </p>
            </Card>
            <div className="space-y-4">
              <Card>
                <div className="flex items-center gap-2 mb-1">
                  <FileText className="w-5 h-5" />
                  <h3 className="font-semibold">Documente utile</h3>
                </div>
                <ul className="text-sm text-zinc-700 space-y-1">
                  <li>Acte medicale (cronologic, PDF)</li>
                  <li>Certificat medico-legal (dacă există)</li>
                  <li>Constatare poliție / proces-verbal</li>
                  <li>Poliță RCA și date asigurator</li>
                  <li>Dovezi cheltuieli / venituri pierdute</li>
                </ul>
              </Card>
              <Card>
                <div className="flex items-center gap-2 mb-1">
                  <HeartPulse className="w-5 h-5" />
                  <h3 className="font-semibold">Cazuri acoperite</h3>
                </div>
                <ul className="text-sm text-zinc-700 space-y-1">
                  <li>Accidente rutiere (RCA/CASCO)</li>
                  <li>Vătămări corporale (art. 193-196 CP)</li>
                  <li>Ucidere din culpă (art. 192 CP)</li>
                  <li>Accidente de muncă</li>
                </ul>
              </Card>
            </div>
          </section>
        )}

        {/* CTA */}
        <section className="mb-8">
          <Card className="bg-zinc-900 text-white">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <div className="text-lg font-semibold">Ai nevoie de o estimare profesionistă?</div>
                <div className="text-sm text-zinc-200">
                  Trimit-mi actele - revin cu un plan și un buget clar.
                </div>
              </div>
              <a
                href="https://wa.me/40745506443"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="inline-flex items-center gap-2 rounded-2xl px-4 py-2 bg-whatsapp text-white hover:bg-whatsapp-hover active:bg-whatsapp-hover"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
                  <path d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.433 5.168L2 22l4.962-1.394A9.953 9.953 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18a7.947 7.947 0 01-4.065-1.117l-.292-.174-2.946.829.79-2.848-.187-.302A7.948 7.948 0 014 12a8 8 0 1116 0 8 8 0 01-8 8zm4.106-5.99c-.223-.111-1.32-.65-1.524-.725-.204-.075-.353-.111-.502.112-.148.223-.575.725-.705.873-.13.149-.26.167-.483.056-.223-.112-.941-.348-1.792-1.107-.663-.591-1.11-1.32-1.24-1.543-.13-.223-.014-.344.098-.455.1-.1.223-.26.335-.39.112-.13.149-.223.223-.372.075-.149.038-.279-.018-.39-.056-.112-.502-1.21-.688-1.353-.181-.14-.38-.152-.502-.156-.13 0-.279.019-.427.019-.149 0-.39.055-.594.278-.204.223-.78.762-.78 1.858 0 1.097.799 2.157.91 2.306.112.148 1.57 2.4 3.803 3.28 1.86.734 2.238.588 2.641.55.404-.036 1.302-.53 1.487-1.042.186-.512.186-.95.13-1.042-.055-.093-.204-.148-.427-.26z" />
                </svg>
                WhatsApp
              </a>
            </div>
          </Card>
        </section>

        {/* Metodă de lucru - mutată la final */}
        <section className="mb-16">
          <Card className="border border-accent">
            <h2 className="text-xl font-semibold mb-3">Metoda mea de lucru este următoarea:</h2>
            <ol className="list-decimal pl-5 space-y-2 text-zinc-700">
              <li>
                Realizez o evaluare rapidă a dosarului pentru a stabili încadrările legale și legătura de cauzalitate.
              </li>
              <li>
                Aplic o strategie duală, depunând atât plângere penală, cât și constituindu-mă parte civilă sau acționând separat pe cale civilă.
              </li>
              <li>
                Negociez cu asiguratorul, deschid dosarul de daună și urmăresc lichidarea acestuia.
              </li>
              <li>
                Reprezint clientul în instanță, aducând probe medico-legale, accidentologice și audiind martori.
              </li>
            </ol>
          </Card>
        </section>

        {/* Bio + reviews */}
        <section className="mb-8">
          <LawyerBioBlock path="/calculator-despagubiri" lang="ro" />
          <GoogleReviewStars lang="ro" className="mt-3" />
        </section>

        {/* Call to Action */}
        <section className="mb-12">
          <Button asChild variant="premium" size="lg" className="border border-hero-foreground" aria-label="Sună-mă acum">
            <a href="tel:+40745506443">
              <span className="inline-flex items-center gap-2"><Phone className="w-5 h-5" /> Sună-mă acum</span>
            </a>
          </Button>
              <ServicesQuickLinks exclude={["/blog", "/contact"]} />
            </section>
        <section className="order-last mt-8 md:order-first md:mt-0 md:mb-4">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="/">Acasă</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink href="/blog">Resurse</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Calculator despăgubiri</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </section>
      </div>
    </div>
  );
}
