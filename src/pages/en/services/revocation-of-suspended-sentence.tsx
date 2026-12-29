import SubServicePage from "@/components/services/SubServicePage";
import { seSubService } from "@/lib/sentenceEnforcement";

const data = seSubService("/en/services/revocation-of-suspended-sentence");

export default function RevocationOfSuspendedSentenceEn() {
  return <SubServicePage data={data} />;
}
