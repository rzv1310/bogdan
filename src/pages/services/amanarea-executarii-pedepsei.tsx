import SubServicePage from "@/components/services/SubServicePage";
import ModelDescarcare from "@/components/executare/ModelDescarcare";
import { epSubService } from "@/lib/executarePedepse";

const data = epSubService("/servicii/amanarea-executarii-pedepsei", {
  MODEL5: <ModelDescarcare id={5} />,
});

export default function AmanareaExecutariiPedepsei() {
  return <SubServicePage data={data} />;
}
