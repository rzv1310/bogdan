import SubServicePage from "@/components/services/SubServicePage";
import { pcSubService } from "@/lib/propertyCrimes";

const data = pcSubService("/en/services/breach-of-trust");

export default function BreachOfTrustEn() {
  return <SubServicePage data={data} />;
}
