import SubServicePage from "@/components/services/SubServicePage";
import { CalculatorPrescriptie } from "@/components/executare/Calculatoare";
import ModelDescarcare from "@/components/executare/ModelDescarcare";
import { epSubService } from "@/lib/executarePedepse";

const data = epSubService("/servicii/prescriptia-executarii-pedepsei", {
  CALC8: <CalculatorPrescriptie />,
  MODEL8: <ModelDescarcare id={8} />,
});

export default function PrescriptiaExecutariiPedepsei() {
  return <SubServicePage data={data} />;
}
