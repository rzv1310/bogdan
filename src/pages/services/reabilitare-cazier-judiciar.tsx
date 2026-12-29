import SubServicePage from "@/components/services/SubServicePage";
import { CalculatorReabilitare } from "@/components/executare/Calculatoare";
import ModelDescarcare from "@/components/executare/ModelDescarcare";
import ReabilitareFrame from "@/components/executare/ReabilitareFrame";
import { epSubService } from "@/lib/executarePedepse";

const data = epSubService("/servicii/reabilitare-cazier-judiciar", {
  CALC2: <CalculatorReabilitare />,
  MODEL2: <ModelDescarcare id={2} />,
  GEN2: <ReabilitareFrame />,
});

export default function ReabilitareCazierJudiciar() {
  return <SubServicePage data={data} />;
}
