import SubServicePage from "@/components/services/SubServicePage";
import { ctaSubService } from "@/lib/criminalTrialsAppeals";

const data = ctaSubService("/en/services/criminal-trial");

export default function CriminalTrialEn() {
  return <SubServicePage data={data} />;
}
