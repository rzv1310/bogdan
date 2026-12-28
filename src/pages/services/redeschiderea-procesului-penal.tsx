import SubServicePage from "@/components/services/SubServicePage";
import { aiSubService } from "@/lib/aparareInstanta";

const data = aiSubService("/servicii/redeschiderea-procesului-penal");

export default function RedeschidereaProcesuluiPenal() {
  return <SubServicePage data={data} />;
}
