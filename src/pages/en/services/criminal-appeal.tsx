import SubServicePage from "@/components/services/SubServicePage";
import { ctaSubService } from "@/lib/criminalTrialsAppeals";

const data = ctaSubService("/en/services/criminal-appeal");

export default function CriminalAppealEn() {
  return <SubServicePage data={data} />;
}
