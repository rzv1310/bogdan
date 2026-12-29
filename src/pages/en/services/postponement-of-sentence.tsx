import SubServicePage from "@/components/services/SubServicePage";
import { seSubService } from "@/lib/sentenceEnforcement";

const data = seSubService("/en/services/postponement-of-sentence");

export default function PostponementOfSentenceEn() {
  return <SubServicePage data={data} />;
}
