import SubServicePage from "@/components/services/SubServicePage";
import { iclSubService } from "@/lib/internationalCriminalLaw";

const data = iclSubService("/en/services/prisoner-transfer-to-romania");

export default function PrisonerTransferToRomaniaEn() {
  return <SubServicePage data={data} />;
}
