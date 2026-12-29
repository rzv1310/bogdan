import SubServicePage from "@/components/services/SubServicePage";
import { seSubService } from "@/lib/sentenceEnforcement";

const data = seSubService("/en/services/sentence-enforcement-challenge");

export default function SentenceEnforcementChallengeEn() {
  return <SubServicePage data={data} />;
}
