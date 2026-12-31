import SubServicePage from "@/components/services/SubServicePage";
import InstrumentFrame from "@/components/consultanta/InstrumentFrame";
import html from "@/instrumente/consultanta/audiere.html?raw";
import { conSubService } from "@/lib/consultanta";

const data = conSubService("/servicii/avocat-martor", {
  AUDIERE: <InstrumentFrame html={html} title="Pregătirea audierii ca martor" />,
});

export default function AvocatMartor() {
  return <SubServicePage data={data} />;
}
