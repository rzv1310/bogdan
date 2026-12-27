import SubServicePage from "@/components/services/SubServicePage";
import { dpiSubService } from "@/lib/dreptPenalInternational";

const data = dpiSubService("/servicii/avocat-cetateni-straini");

export default function AvocatCetateniStraini() {
  return <SubServicePage data={data} />;
}
