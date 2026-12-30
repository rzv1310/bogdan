import SubServicePage from "@/components/services/SubServicePage";
import { pcSubService } from "@/lib/propertyCrimes";

const data = pcSubService("/en/services/disturbance-of-possession");

export default function DisturbanceOfPossessionEn() {
  return <SubServicePage data={data} />;
}
