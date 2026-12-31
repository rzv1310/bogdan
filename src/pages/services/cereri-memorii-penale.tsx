import SubServicePage from "@/components/services/SubServicePage";
import { conSubService } from "@/lib/consultanta";

const data = conSubService("/servicii/cereri-memorii-penale");

export default function CereriMemoriiPenale() {
  return <SubServicePage data={data} />;
}
