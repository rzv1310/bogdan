import SubServicePage from "@/components/services/SubServicePage";
import { iclSubService } from "@/lib/internationalCriminalLaw";

const data = iclSubService("/en/services/recognition-foreign-criminal-judgments");

export default function RecognitionForeignCriminalJudgmentsEn() {
  return <SubServicePage data={data} />;
}
