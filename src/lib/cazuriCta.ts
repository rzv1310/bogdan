export type CaseCtaKind = "call" | "whatsapp" | "contact";

export type CaseCta = {
  caseId: string;
  kind: CaseCtaKind;
  text: string;
  label: string;
  href: string;
};

const PHONE_HREF = "tel:+40745506443";
const WHATSAPP_HREF = "https://wa.me/40745506443";
const CONTACT_HREF = "/contact";

export const caseCtas: CaseCta[] = [
  {
    caseId: "luare-de-mita",
    kind: "call",
    text: "Dacă ai fost denunțat, ai primit o citație sau dosarul se află deja în instanță, putem analiza declarațiile, interceptările și etapa procedurii. Pentru o discuție inițială, mă poți suna.",
    label: "Sună pentru o discuție",
    href: PHONE_HREF,
  },
  {
    caseId: "abuz-in-serviciu",
    kind: "whatsapp",
    text: "Dacă ești cercetat pentru decizii luate în exercitarea funcției sau ți se impută un prejudiciu, îmi poți scrie pe WhatsApp câteva detalii despre actele primite și stadiul dosarului.",
    label: "Scrie-mi pe WhatsApp",
    href: WHATSAPP_HREF,
  },
  {
    caseId: "transferuri-bancare",
    kind: "contact",
    text: "Dacă sunt verificate transferuri prin conturile tale ori ai bunuri blocate prin măsuri asigurătorii, poți trimite prin formular o scurtă descriere și actele relevante pentru o programare.",
    label: "Programează o evaluare",
    href: CONTACT_HREF,
  },
  {
    caseId: "perchezitie",
    kind: "call",
    text: "Dacă ai trecut printr-o percheziție, ai fost citat la DIICOT sau ai întrebări despre legalitatea probelor, putem discuta întâi ce s-a întâmplat și ce acte ai primit.",
    label: "Discută telefonic",
    href: PHONE_HREF,
  },
  {
    caseId: "delapidare",
    kind: "whatsapp",
    text: "Dacă verificările interne indică folosirea banilor companiei de către un angajat sau pregătești o plângere penală, îmi poți descrie pe WhatsApp situația și documentele de care dispui.",
    label: "Scrie-mi pe WhatsApp",
    href: WHATSAPP_HREF,
  },
  {
    caseId: "parte-civila",
    kind: "contact",
    text: "Dacă compania ta a suferit pierderi și vrei să evaluezi sesizarea penală, constituirea ca parte civilă sau recuperarea prejudiciului, poți solicita o programare prin formular.",
    label: "Solicită o programare",
    href: CONTACT_HREF,
  },
  {
    caseId: "frauda-informatica",
    kind: "call",
    text: "Dacă ai descoperit accesări neautorizate, tranzacții suspecte sau urmărești recuperarea unor active, putem discuta telefonic despre datele disponibile și pașii unei investigații interne.",
    label: "Sună pentru o evaluare",
    href: PHONE_HREF,
  },
  {
    caseId: "plati-neobisnuite",
    kind: "whatsapp",
    text: "Dacă ai identificat plăți neobișnuite în grupul de companii și nu știi încă dacă este necesară o sesizare, îmi poți scrie pe WhatsApp despre tranzacții și verificările deja efectuate.",
    label: "Scrie-mi pe WhatsApp",
    href: WHATSAPP_HREF,
  },
  {
    caseId: "investigatii-paralele",
    kind: "contact",
    text: "Dacă investigația internă se suprapune cu cercetări în mai multe state sau cu solicitări de documente, poți solicita o programare pentru a coordona răspunsurile și comunicarea cu echipele locale.",
    label: "Programează o consultație",
    href: CONTACT_HREF,
  },
  {
    caseId: "conformitate",
    kind: "call",
    text: "Dacă ai identificat nereguli la filiale și vrei să clarifici verificările, măsurile corective sau posibilitatea sesizării autorităților, putem începe cu o discuție telefonică.",
    label: "Discută telefonic",
    href: PHONE_HREF,
  },
];

export const caseCtaById = new Map(caseCtas.map((cta) => [cta.caseId, cta]));
