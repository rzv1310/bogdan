import SubServicePage from "@/components/services/SubServicePage";
import InstrumentFrame from "@/components/consultanta/InstrumentFrame";
import html from "@/instrumente/consultations/second-opinion.html?raw";
import { conEnSubService } from "@/lib/consultations";

const data = conEnSubService("/en/services/second-opinion-criminal-case", {
  OPINION: <InstrumentFrame html={html} title="Second opinion checklist" lang="en" />,
});

export default function SecondOpinionCriminalCaseEn() {
  return <SubServicePage data={data} />;
}
