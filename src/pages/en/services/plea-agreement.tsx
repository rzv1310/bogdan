import SubServicePage from "@/components/services/SubServicePage";
import { ctaSubService } from "@/lib/criminalTrialsAppeals";

const data = ctaSubService("/en/services/plea-agreement");

export default function PleaAgreementEn() {
  return <SubServicePage data={data} />;
}
