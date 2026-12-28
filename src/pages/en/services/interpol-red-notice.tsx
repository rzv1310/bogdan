import SubServicePage from "@/components/services/SubServicePage";
import { iclSubService } from "@/lib/internationalCriminalLaw";

const data = iclSubService("/en/services/interpol-red-notice");

export default function InterpolRedNoticeEn() {
  return <SubServicePage data={data} />;
}
