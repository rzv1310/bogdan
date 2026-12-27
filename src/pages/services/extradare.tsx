import SubServicePage from "@/components/services/SubServicePage";
import { dpiSubService } from "@/lib/dreptPenalInternational";

const data = dpiSubService("/servicii/extradare");

export default function Extradare() {
  return <SubServicePage data={data} />;
}
