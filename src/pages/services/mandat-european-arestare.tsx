import SubServicePage from "@/components/services/SubServicePage";
import { dpiSubService } from "@/lib/dreptPenalInternational";

const data = dpiSubService("/servicii/mandat-european-arestare");

export default function MandatEuropeanArestare() {
  return <SubServicePage data={data} />;
}
