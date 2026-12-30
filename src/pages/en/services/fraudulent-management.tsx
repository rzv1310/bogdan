import SubServicePage from "@/components/services/SubServicePage";
import { pcSubService } from "@/lib/propertyCrimes";

const data = pcSubService("/en/services/fraudulent-management");

export default function FraudulentManagementEn() {
  return <SubServicePage data={data} />;
}
