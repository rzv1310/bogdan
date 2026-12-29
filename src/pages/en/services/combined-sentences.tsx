import SubServicePage from "@/components/services/SubServicePage";
import { CombinedSentencesCalculator } from "@/components/executare/CalculatorsEn";
import { seSubService } from "@/lib/sentenceEnforcement";

const data = seSubService("/en/services/combined-sentences", {
  CALC4: <CombinedSentencesCalculator />,
});

export default function CombinedSentencesEn() {
  return <SubServicePage data={data} />;
}
