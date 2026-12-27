import SubServicePage from "@/components/services/SubServicePage";
import { dpiSubService } from "@/lib/dreptPenalInternational";

const data = dpiSubService("/servicii/interpol");

export default function Interpol() {
  return <SubServicePage data={data} />;
}
