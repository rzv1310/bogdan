import SubServicePage from "@/components/services/SubServicePage";
import { dpiSubService } from "@/lib/dreptPenalInternational";

const data = dpiSubService("/servicii/recunoastere-hotarari-penale-straine");

export default function RecunoastereHotarariPenaleStraine() {
  return <SubServicePage data={data} />;
}
