import SubServicePage from "@/components/services/SubServicePage";
import { CalculatorContopire } from "@/components/executare/Calculatoare";
import ModelDescarcare from "@/components/executare/ModelDescarcare";
import { epSubService } from "@/lib/executarePedepse";

const data = epSubService("/servicii/contopirea-pedepselor", {
  CALC4: <CalculatorContopire />,
  MODEL4: <ModelDescarcare id={4} />,
});

export default function ContopireaPedepselor() {
  return <SubServicePage data={data} />;
}
