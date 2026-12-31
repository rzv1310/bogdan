import SubServicePage from "@/components/services/SubServicePage";
import { conEnSubService } from "@/lib/consultations";

const data = conEnSubService("/en/services/online-criminal-law-consultation");

export default function OnlineCriminalLawConsultationEn() {
  return <SubServicePage data={data} />;
}
