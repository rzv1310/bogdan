import SubServicePage from "@/components/services/SubServicePage";
import InstrumentFrame from "@/components/consultanta/InstrumentFrame";
import html from "@/instrumente/consultanta/consultare.html?raw";
import { conSubService } from "@/lib/consultanta";

const data = conSubService("/servicii/studiu-dosar-penal", {
  GEN: <InstrumentFrame html={html} title="Generator de cerere de consultare a dosarului" />,
});

export default function StudiuDosarPenal() {
  return <SubServicePage data={data} />;
}
