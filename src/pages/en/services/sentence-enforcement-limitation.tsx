import SubServicePage from "@/components/services/SubServicePage";
import { LimitationCalculator } from "@/components/executare/CalculatorsEn";
import { seSubService } from "@/lib/sentenceEnforcement";

const data = seSubService("/en/services/sentence-enforcement-limitation", {
  CALC8: <LimitationCalculator />,
});

export default function SentenceEnforcementLimitationEn() {
  return <SubServicePage data={data} />;
}
