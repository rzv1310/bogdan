import SubServicePage from "@/components/services/SubServicePage";
import { dpiSubService } from "@/lib/dreptPenalInternational";

const base = dpiSubService("/servicii/interpol");

// Secțiunea „În ce situație te afli?” are fundal bej, la cererea utilizatoarei.
const data = {
  ...base,
  sections: base.sections.map((section) =>
    section.h2 === "În ce situație te afli?" ? { ...section, cardClassName: "bg-[#faf0e6]" } : section,
  ),
};

export default function Interpol() {
  return <SubServicePage data={data} />;
}
