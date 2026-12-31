import SubServicePage from "@/components/services/SubServicePage";
import InstrumentFrame from "@/components/consultanta/InstrumentFrame";
import html from "@/instrumente/consultanta/opinie.html?raw";
import { conSubService } from "@/lib/consultanta";

const data = conSubService("/servicii/a-doua-opinie-dosar-penal", {
  OPINIE: <InstrumentFrame html={html} title="Chestionar pentru o a doua opinie" />,
});

export default function ADouaOpinieDosarPenal() {
  return <SubServicePage data={data} />;
}
