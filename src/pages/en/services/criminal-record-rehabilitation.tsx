import SubServicePage from "@/components/services/SubServicePage";
import { RehabilitationCalculator } from "@/components/executare/CalculatorsEn";
import ApplicationFrame from "@/components/executare/ApplicationFrame";
import { seSubService } from "@/lib/sentenceEnforcement";

const data = seSubService("/en/services/criminal-record-rehabilitation", {
  CALC2: <RehabilitationCalculator />,
  GEN: <ApplicationFrame />,
});

export default function CriminalRecordRehabilitationEn() {
  return <SubServicePage data={data} />;
}
