import SubServicePage from "@/components/services/SubServicePage";
import { CalculatorLiberare } from "@/components/executare/Calculatoare";
import ModelDescarcare from "@/components/executare/ModelDescarcare";
import { epSubService } from "@/lib/executarePedepse";

const data = epSubService("/servicii/liberare-conditionata", {
  CALC1: <CalculatorLiberare />,
  MODEL1: <ModelDescarcare id={1} />,
});

export default function LiberareConditionata() {
  return <SubServicePage data={data} />;
}
