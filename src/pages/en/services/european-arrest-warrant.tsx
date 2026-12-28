import SubServicePage from "@/components/services/SubServicePage";
import { iclSubService } from "@/lib/internationalCriminalLaw";

const data = iclSubService("/en/services/european-arrest-warrant");

export default function EuropeanArrestWarrantEn() {
  return <SubServicePage data={data} />;
}
