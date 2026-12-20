// Reper brut, fără ajustarea pentru zile nelucrătoare. Nu stabilește legea aplicabilă.
// Portare 1:1 a content/plangeri/termen.mjs din pachetul de implementare.
// Mutarea peste zilele nelucrătoare se face în src/lib/termene.
import { nivelUrgenta, zileRo, type NivelUrgenta } from "@/lib/termene/termen";

function parseDay(iso: string) {
  if (typeof iso !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) throw new Error("Verifică data.");
  const d = new Date(iso + "T00:00:00Z");
  if (!Number.isFinite(d.getTime()) || d.toISOString().slice(0, 10) !== iso || d.getUTCFullYear() < 1000)
    throw new Error("Data nu există.");
  return d;
}
export function aziBucuresti(now = new Date()) {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat("ro-RO", { timeZone: "Europe/Bucharest", year: "numeric", month: "2-digit", day: "2-digit" })
      .formatToParts(now)
      .map(({ type, value }) => [type, value]),
  );
  return [p.year, p.month, p.day].join("-");
}
export interface Reper {
  iso: string;
  weekend: boolean;
  atins: boolean;
}
export function reper(data: string, cazSimplu: boolean, azi = aziBucuresti()): Reper | null {
  if (cazSimplu !== true) return null;
  const d = parseDay(data);
  if (d > parseDay(azi)) throw new Error("Alege o dată care nu este în viitor.");
  const m = d.getUTCMonth() + 3,
    y = d.getUTCFullYear();
  const zi = Math.min(d.getUTCDate(), new Date(Date.UTC(y, m + 1, 0)).getUTCDate());
  const rezultat = new Date(Date.UTC(y, m, zi));
  const iso = rezultat.toISOString().slice(0, 10);
  return { iso, weekend: [6, 0].includes(rezultat.getUTCDay()), atins: iso <= azi };
}

const LUNI = ["ianuarie", "februarie", "martie", "aprilie", "mai", "iunie", "iulie", "august", "septembrie", "octombrie", "noiembrie", "decembrie"];
/** "2026-09-12" -> "12 septembrie 2026", from the ISO parts, with no time zone shift. */
export function dataRo(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${LUNI[m - 1]} ${y}`;
}

/** Mesajul indicatorului de urgență, față de termenul principal estimat. Nu afirmă niciodată că termenul este pierdut. */
export function mesajUrgenta(zileRamase: number): { nivel: NivelUrgenta; mesaj: string } {
  const nivel = nivelUrgenta(zileRamase);
  const zile = zileRo(zileRamase);
  const mesaj =
    zileRamase > 30
      ? `Mai ai aproximativ ${zile} pentru depunerea plângerii.`
      : zileRamase >= 15
        ? `Mai sunt ${zile} până la expirarea termenului estimat.`
        : zileRamase >= 8
          ? "Termenul estimat se apropie. Pregătește documentele necesare."
          : zileRamase > 1
            ? `Mai sunt doar ${zile} până la expirarea termenului estimat.`
            : zileRamase === 1
              ? "Mai este o singură zi până la expirarea termenului estimat."
              : zileRamase === 0
                ? "Astăzi este ultima zi estimată pentru depunerea plângerii."
                : `Termenul estimat a fost depășit cu ${zile}. Verifică dacă situației tale i se aplică reguli speciale.`;
  return { nivel, mesaj };
}
