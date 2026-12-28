import SubServicePage from "@/components/services/SubServicePage";
import { ctaSubService } from "@/lib/criminalTrialsAppeals";

const data = ctaSubService("/en/services/revision-criminal-judgment");

export default function RevisionCriminalJudgmentEn() {
  return <SubServicePage data={data} />;
}
