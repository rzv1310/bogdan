import SubServicePage from "@/components/services/SubServicePage";
import { ctaSubService } from "@/lib/criminalTrialsAppeals";

const data = ctaSubService("/en/services/trial-in-absentia");

export default function TrialInAbsentiaEn() {
  return <SubServicePage data={data} />;
}
