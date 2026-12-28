import SubServicePage from "@/components/services/SubServicePage";
import { aiSubService } from "@/lib/aparareInstanta";

const data = aiSubService("/servicii/procedura-simplificata");

export default function ProceduraSimplificata() {
  return <SubServicePage data={data} />;
}
