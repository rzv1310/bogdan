import SubServicePage from "@/components/services/SubServicePage";
import ModelDescarcare from "@/components/executare/ModelDescarcare";
import { epSubService } from "@/lib/executarePedepse";

const data = epSubService("/servicii/intreruperea-executarii-pedepsei", {
  MODEL6: <ModelDescarcare id={6} />,
});

export default function IntrerupereaExecutariiPedepsei() {
  return <SubServicePage data={data} />;
}
