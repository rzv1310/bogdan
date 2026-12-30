import SubServicePage from "@/components/services/SubServicePage";
import { pcSubService } from "@/lib/propertyCrimes";

const data = pcSubService("/en/services/robbery");

export default function RobberyEn() {
  return <SubServicePage data={data} />;
}
