import SubServicePage from "@/components/services/SubServicePage";
import { ctaSubService } from "@/lib/criminalTrialsAppeals";

const data = ctaSubService("/en/services/simplified-criminal-procedure");

export default function SimplifiedCriminalProcedureEn() {
  return <SubServicePage data={data} />;
}
