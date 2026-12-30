import SubServicePage from "@/components/services/SubServicePage";
import { pcSubService } from "@/lib/propertyCrimes";

const data = pcSubService("/en/services/keeping-found-property");

export default function KeepingFoundPropertyEn() {
  return <SubServicePage data={data} />;
}
