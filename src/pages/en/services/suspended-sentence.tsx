import SubServicePage from "@/components/services/SubServicePage";
import { seSubService } from "@/lib/sentenceEnforcement";

const data = seSubService("/en/services/suspended-sentence");

export default function SuspendedSentenceEn() {
  return <SubServicePage data={data} />;
}
