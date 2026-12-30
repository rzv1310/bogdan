import SubServicePage from "@/components/services/SubServicePage";
import { pcSubService } from "@/lib/propertyCrimes";

const data = pcSubService("/en/services/criminal-damage");

export default function CriminalDamageEn() {
  return <SubServicePage data={data} />;
}
