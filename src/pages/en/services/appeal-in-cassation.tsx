import SubServicePage from "@/components/services/SubServicePage";
import { ctaSubService } from "@/lib/criminalTrialsAppeals";

const data = ctaSubService("/en/services/appeal-in-cassation");

export default function AppealInCassationEn() {
  return <SubServicePage data={data} />;
}
