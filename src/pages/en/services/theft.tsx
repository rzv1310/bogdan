import SubServicePage from "@/components/services/SubServicePage";
import { TheftCalculator, TheftGuide } from "@/components/patrimoniu/TheftTools";
import { pcSubService } from "@/lib/propertyCrimes";

const data = pcSubService("/en/services/theft", {
  CALC: <TheftCalculator mode="normal" />,
  GUIDE: <TheftGuide />,
});

export default function TheftEn() {
  return <SubServicePage data={data} />;
}
