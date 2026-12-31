import SubServicePage from "@/components/services/SubServicePage";
import { conSubService } from "@/lib/consultanta";

const data = conSubService("/servicii/redactare-plangere-penala");

export default function RedactarePlangerePenala() {
  return <SubServicePage data={data} />;
}
