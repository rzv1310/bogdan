import SubServicePage from "@/components/services/SubServicePage";
import { conEnSubService } from "@/lib/consultations";

const data = conEnSubService("/en/services/criminal-complaint");

export default function CriminalComplaintEn() {
  return <SubServicePage data={data} />;
}
