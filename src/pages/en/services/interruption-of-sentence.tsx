import SubServicePage from "@/components/services/SubServicePage";
import { seSubService } from "@/lib/sentenceEnforcement";

const data = seSubService("/en/services/interruption-of-sentence");

export default function InterruptionOfSentenceEn() {
  return <SubServicePage data={data} />;
}
