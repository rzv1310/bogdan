import SubServicePage from "@/components/services/SubServicePage";
import { conEnSubService } from "@/lib/consultations";

const data = conEnSubService("/en/services/juvenile-criminal-lawyer");

export default function JuvenileCriminalLawyerEn() {
  return <SubServicePage data={data} />;
}
