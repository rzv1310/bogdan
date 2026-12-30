import SubServicePage from "@/components/services/SubServicePage";
import { CalculatorFurt } from "@/components/patrimoniu/InstrumenteFurt";
import { patSubService } from "@/lib/patrimoniu";

const data = patSubService("/servicii/furt-in-scop-de-folosinta", { CALC: <CalculatorFurt mod="vehicul" /> });

export default function FurtInScopDeFolosinta() {
  return <SubServicePage data={data} />;
}
