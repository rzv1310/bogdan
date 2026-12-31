import SubServicePage from "@/components/services/SubServicePage";
import { conEnSubService } from "@/lib/consultations";

const data = conEnSubService("/en/services/change-criminal-lawyer");

export default function ChangeCriminalLawyerEn() {
  return <SubServicePage data={data} />;
}
