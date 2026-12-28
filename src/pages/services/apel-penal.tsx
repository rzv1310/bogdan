import SubServicePage from "@/components/services/SubServicePage";
import { aiSubService } from "@/lib/aparareInstanta";

const data = aiSubService("/servicii/apel-penal");

export default function ApelPenal() {
  return <SubServicePage data={data} />;
}
