import SubServicePage from "@/components/services/SubServicePage";
import { ParoleCalculator } from "@/components/executare/CalculatorsEn";
import { seSubService } from "@/lib/sentenceEnforcement";

const data = seSubService("/en/services/parole", {
  CALC1: <ParoleCalculator />,
});

export default function ParoleEn() {
  return <SubServicePage data={data} />;
}
