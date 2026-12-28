import SubServicePage from "@/components/services/SubServicePage";
import { aiSubService } from "@/lib/aparareInstanta";

const data = aiSubService("/servicii/acord-recunoastere-vinovatie");

export default function AcordRecunoastereVinovatie() {
  return <SubServicePage data={data} />;
}
