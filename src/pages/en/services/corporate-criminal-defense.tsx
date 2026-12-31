import SubServicePage from "@/components/services/SubServicePage";
import { conEnSubService } from "@/lib/consultations";

const data = conEnSubService("/en/services/corporate-criminal-defense");

export default function CorporateCriminalDefenseEn() {
  return <SubServicePage data={data} />;
}
