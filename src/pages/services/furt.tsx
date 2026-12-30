import SubServicePage from "@/components/services/SubServicePage";
import { CalculatorFurt, GhidFurt } from "@/components/patrimoniu/InstrumenteFurt";
import { patSubService } from "@/lib/patrimoniu";

const data = patSubService("/servicii/furt", {
  CALC: <CalculatorFurt mod="normal" />,
  GHID: <GhidFurt />,
});

export default function Furt() {
  return <SubServicePage data={data} />;
}
