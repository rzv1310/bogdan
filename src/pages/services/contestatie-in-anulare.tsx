import SubServicePage from "@/components/services/SubServicePage";
import { aiSubService } from "@/lib/aparareInstanta";

const data = aiSubService("/servicii/contestatie-in-anulare");

export default function ContestatieInAnulare() {
  return <SubServicePage data={data} />;
}
