import SubServicePage from "@/components/services/SubServicePage";
import { conEnSubService } from "@/lib/consultations";

const data = conEnSubService("/en/services/evidence-requests-and-submissions");

export default function EvidenceRequestsAndSubmissionsEn() {
  return <SubServicePage data={data} />;
}
