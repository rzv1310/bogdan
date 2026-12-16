import {
  Document,
  Font,
  Link,
  Page,
  StyleSheet,
  Text,
  View,
} from "@react-pdf/renderer";

export type CompensationEstimateData = {
  generatedAt: string;
  eventType: string;
  ittDays: number;
  hospDays: number;
  disability: number;
  age: number;
  psych: number;
  netIncome: number;
  monthsOff: number;
  medCosts: number;
  travelCare: number;
  otherCosts: number;
  victimFault: number;
  cap: number;
  material: number;
  lostWages: number;
  morale: number;
  gross: number;
  net: number;
  low: number;
  high: number;
  typeFactor: number;
  ageFactor: number;
};

Font.register({
  family: "RobotoPDF",
  fonts: [
    { src: "/fonts/Roboto-Regular.ttf", fontWeight: "normal" },
    { src: "/fonts/Roboto-Bold.ttf", fontWeight: "bold" },
  ],
});

const colors = {
  text: "#18181b",
  muted: "#52525b",
  border: "#d4d4d8",
  soft: "#f4f4f5",
  accent: "#a16207",
};

const styles = StyleSheet.create({
  page: {
    paddingTop: 36,
    paddingBottom: 54,
    paddingHorizontal: 40,
    fontFamily: "RobotoPDF",
    fontSize: 10,
    lineHeight: 1.4,
    color: colors.text,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 6,
  },
  subtitle: {
    color: colors.muted,
    marginBottom: 3,
  },
  source: {
    color: colors.muted,
    textDecoration: "none",
    marginBottom: 16,
  },
  notice: {
    borderWidth: 1,
    borderColor: colors.accent,
    borderStyle: "solid",
    borderRadius: 5,
    padding: 10,
    marginBottom: 16,
  },
  noticeTitle: {
    color: colors.accent,
    fontSize: 11,
    fontWeight: "bold",
    marginBottom: 3,
  },
  summary: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  summaryBox: {
    width: "48.5%",
    backgroundColor: colors.soft,
    borderRadius: 5,
    padding: 12,
  },
  summaryLabel: {
    color: colors.muted,
    marginBottom: 5,
  },
  summaryValue: {
    fontSize: 16,
    fontWeight: "bold",
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: "bold",
    marginTop: 14,
    marginBottom: 7,
  },
  row: {
    flexDirection: "row",
    borderBottomWidth: 0.5,
    borderBottomColor: colors.border,
    borderBottomStyle: "solid",
    paddingVertical: 3,
  },
  rowLabel: {
    width: "67%",
    paddingRight: 10,
    color: colors.muted,
  },
  rowValue: {
    width: "33%",
    textAlign: "right",
    fontWeight: "bold",
  },
  bullet: {
    flexDirection: "row",
    marginBottom: 8,
  },
  bulletDot: {
    width: 14,
    color: colors.accent,
    fontWeight: "bold",
  },
  bulletText: {
    flex: 1,
  },
  disclaimer: {
    backgroundColor: colors.soft,
    borderRadius: 5,
    padding: 12,
    marginTop: 14,
  },
  contact: {
    marginTop: 18,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    borderTopStyle: "solid",
  },
  contactLink: {
    color: colors.accent,
    textDecoration: "none",
    fontWeight: "bold",
  },
});

const fmtRON = (value: number) =>
  new Intl.NumberFormat("ro-RO", {
    style: "currency",
    currency: "RON",
    maximumFractionDigits: 0,
  }).format(Math.max(0, Math.round(value || 0)));

const fmtNumber = (value: number) =>
  new Intl.NumberFormat("ro-RO", { maximumFractionDigits: 2 }).format(value || 0);

const fmtFactor = (value: number) =>
  new Intl.NumberFormat("ro-RO", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value || 0);

const eventLabels: Record<string, string> = {
  accident: "Accident rutier",
  agresiune: "Agresiune",
  altul: "Altul",
};

function DataRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.row} wrap={false}>
      <Text style={styles.rowLabel}>{label}</Text>
      <Text style={styles.rowValue}>{value}</Text>
    </View>
  );
}

function Assumption({ children }: { children: React.ReactNode }) {
  return (
    <View style={styles.bullet}>
      <Text style={styles.bulletDot}>•</Text>
      <Text style={styles.bulletText}>{children}</Text>
    </View>
  );
}

export default function CompensationEstimatePDF({ data }: { data: CompensationEstimateData }) {
  const generatedAt = new Intl.DateTimeFormat("ro-RO", {
    dateStyle: "long",
    timeStyle: "short",
    timeZone: "Europe/Bucharest",
  }).format(new Date(data.generatedAt));

  return (
    <Document
      title="Estimare orientativă despăgubiri"
      author="Avocat Bogdan Lamatic"
      subject="Rezultatul calculatorului de despăgubiri și ipotezele utilizate"
    >
      <Page size="A4" style={styles.page} wrap>
        <Text style={styles.title}>Estimare orientativă despăgubiri</Text>
        <Text style={styles.subtitle}>Generat la {generatedAt}</Text>
        <Link src="https://avocatpenalbucuresti.ro/calculator-despagubiri" style={styles.source}>
          avocatpenalbucuresti.ro/calculator-despagubiri
        </Link>

        <View style={styles.notice}>
          <Text style={styles.noticeTitle}>Rezultat orientativ, neoficial</Text>
          <Text>
            Această estimare are exclusiv scop informativ și nu reprezintă consultanță juridică sau o promisiune privind valoarea despăgubirilor.
          </Text>
        </View>

        <View style={styles.summary}>
          <View style={styles.summaryBox}>
            <Text style={styles.summaryLabel}>Interval estimat</Text>
            <Text style={styles.summaryValue}>{fmtRON(data.low)} - {fmtRON(data.high)}</Text>
          </View>
          <View style={styles.summaryBox}>
            <Text style={styles.summaryLabel}>Valoare de referință</Text>
            <Text style={styles.summaryValue}>{fmtRON(data.net)}</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Detalierea rezultatului</Text>
        <DataRow label="Cheltuieli medicale, transport, îngrijire și alte cheltuieli" value={fmtRON(data.medCosts + data.travelCare + data.otherCosts)} />
        <DataRow label="Venituri pierdute" value={fmtRON(data.lostWages)} />
        <DataRow label="Subtotal daune materiale" value={fmtRON(data.material)} />
        <DataRow label="Daune morale estimate" value={fmtRON(data.morale)} />
        <DataRow label="Total înainte de ajustări" value={fmtRON(data.gross)} />
        <DataRow label="Reducere pentru cota de vinovăție a victimei" value={`${fmtNumber(data.victimFault)}%`} />
        <DataRow label="Plafon poliță aplicat" value={data.cap > 0 ? fmtRON(data.cap) : "Fără plafon introdus"} />
        <DataRow label="Rezultat după ajustări" value={fmtRON(data.net)} />

        <Text style={styles.sectionTitle}>Datele introduse</Text>
        <DataRow label="Tip eveniment" value={eventLabels[data.eventType] || "Altul"} />
        <DataRow label="Zile îngrijiri medicale (ITT)" value={`${fmtNumber(data.ittDays)} zile`} />
        <DataRow label="Zile spitalizare" value={`${fmtNumber(data.hospDays)} zile`} />
        <DataRow label="Invaliditate permanentă" value={`${fmtNumber(data.disability)}%`} />
        <DataRow label="Vârsta victimei" value={`${fmtNumber(data.age)} ani`} />
        <DataRow label="Impact psihologic" value={`${fmtNumber(data.psych)}/5`} />
        <DataRow label="Venit net lunar" value={fmtRON(data.netIncome)} />
        <DataRow label="Luni incapacitate de muncă" value={fmtNumber(data.monthsOff)} />
        <DataRow label="Cheltuieli medicale" value={fmtRON(data.medCosts)} />
        <DataRow label="Transport și îngrijire" value={fmtRON(data.travelCare)} />
        <DataRow label="Alte cheltuieli" value={fmtRON(data.otherCosts)} />
        <DataRow label="Cota de vinovăție a victimei" value={`${fmtNumber(data.victimFault)}%`} />
        <DataRow label="Plafon poliță introdus" value={data.cap > 0 ? fmtRON(data.cap) : "Nespecificat"} />

      </Page>

      <Page size="A4" style={styles.page} wrap>
        <Text style={styles.title}>Ipotezele și regulile utilizate</Text>
        <Text style={styles.subtitle}>Metodă euristică, neoficială, folosită de calculatorul online.</Text>

        <Text style={styles.sectionTitle}>Daune materiale</Text>
        <Assumption>
          Veniturile pierdute sunt calculate prin înmulțirea venitului net lunar cu numărul lunilor de incapacitate de muncă: {fmtRON(data.netIncome)} x {fmtNumber(data.monthsOff)} = {fmtRON(data.lostWages)}.
        </Assumption>
        <Assumption>
          Daunele materiale însumează cheltuielile medicale, transportul și îngrijirea, celelalte cheltuieli și veniturile pierdute.
        </Assumption>

        <Text style={styles.sectionTitle}>Daune morale</Text>
        <Assumption>Calculul pornește de la o valoare de bază de {fmtRON(3000)}.</Assumption>
        <Assumption>Se adaugă {fmtRON(200)} pentru fiecare zi ITT, maximum 3.650 de zile luate în calcul.</Assumption>
        <Assumption>Se adaugă {fmtRON(500)} pentru fiecare zi de spitalizare, maximum 365 de zile luate în calcul.</Assumption>
        <Assumption>Se adaugă până la {fmtRON(80000)} pentru invaliditate permanentă, proporțional cu procentul introdus.</Assumption>
        <Assumption>Se adaugă {fmtRON(3000)} pentru fiecare nivel de impact psihologic selectat, pe o scară de la 1 la 5.</Assumption>
        <Assumption>
          Factorul pentru tipul evenimentului este {fmtFactor(data.typeFactor)}: 1,10 pentru agresiune și 1,00 pentru accident rutier sau alt eveniment.
        </Assumption>
        <Assumption>
          Factorul pentru vârstă este {fmtFactor(data.ageFactor)}: 1,20 sub 18 ani, 1,10 între 18 și 35 de ani, 1,00 între 36 și 60 de ani și 0,90 peste 60 de ani.
        </Assumption>

        <Text style={styles.sectionTitle}>Ajustări și interval</Text>
        <Assumption>Daunele materiale și morale sunt adunate înainte de ajustări.</Assumption>
        <Assumption>Rezultatul este redus proporțional cu cota de vinovăție a victimei.</Assumption>
        <Assumption>Dacă a fost introdus un plafon al poliței, rezultatul este limitat la acea valoare.</Assumption>
        <Assumption>Intervalul afișat este cuprins între 80% și 120% din rezultatul după ajustări.</Assumption>
        <Assumption>Sumele sunt exprimate în RON și rotunjite la leu pentru afișare.</Assumption>

        <View style={styles.disclaimer}>
          <Text style={styles.noticeTitle}>Mențiune importantă</Text>
          <Text>
            Acest calculator oferă o estimare orientativă, neavând caracter oficial sau de consultanță juridică. Sumele reale depind de probe, inclusiv acte medicale și expertize, încadrări juridice, culpa părților, limite de răspundere ale asiguratorului și practica instanțelor și ASF. Pentru un calcul exact este necesară analiză individuală.
          </Text>
        </View>

        <View style={styles.contact}>
          <Text style={styles.sectionTitle}>Evaluare individuală</Text>
          <Text>Avocat Bogdan Lamatic - Baroul București</Text>
          <Text>
            Telefon: <Link src="tel:+40745506443" style={styles.contactLink}>+40 745 506 443</Link>
          </Text>
          <Text>
            E-mail: <Link src="mailto:contact@avocatpenalbucuresti.ro" style={styles.contactLink}>contact@avocatpenalbucuresti.ro</Link>
          </Text>
        </View>

      </Page>
    </Document>
  );
}
