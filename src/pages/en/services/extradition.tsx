import SubServicePage from "@/components/services/SubServicePage";
import { iclSubService } from "@/lib/internationalCriminalLaw";

const data = iclSubService("/en/services/extradition");

export default function ExtraditionEn() {
  return <SubServicePage data={data} />;
}
