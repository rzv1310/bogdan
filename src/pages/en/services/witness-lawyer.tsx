import SubServicePage from "@/components/services/SubServicePage";
import InstrumentFrame from "@/components/consultanta/InstrumentFrame";
import html from "@/instrumente/consultations/interview.html?raw";
import { conEnSubService } from "@/lib/consultations";

const data = conEnSubService("/en/services/witness-lawyer", {
  INTERVIEW: <InstrumentFrame html={html} title="Interview preparation checklist" lang="en" />,
});

export default function WitnessLawyerEn() {
  return <SubServicePage data={data} />;
}
