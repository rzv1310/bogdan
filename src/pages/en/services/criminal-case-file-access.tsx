import SubServicePage from "@/components/services/SubServicePage";
import InstrumentFrame from "@/components/consultanta/InstrumentFrame";
import html from "@/instrumente/consultations/file-access.html?raw";
import { conEnSubService } from "@/lib/consultations";

const data = conEnSubService("/en/services/criminal-case-file-access", {
  ACCESS: <InstrumentFrame html={html} title="Criminal case file access request generator" lang="en" />,
});

export default function CriminalCaseFileAccessEn() {
  return <SubServicePage data={data} />;
}
