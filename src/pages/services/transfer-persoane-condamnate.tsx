import SubServicePage from "@/components/services/SubServicePage";
import { dpiSubService } from "@/lib/dreptPenalInternational";

const data = dpiSubService("/servicii/transfer-persoane-condamnate");

export default function TransferPersoaneCondamnate() {
  return <SubServicePage data={data} />;
}
