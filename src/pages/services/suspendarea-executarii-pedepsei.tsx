import SubServicePage from "@/components/services/SubServicePage";
import { epSubService } from "@/lib/executarePedepse";

const data = epSubService("/servicii/suspendarea-executarii-pedepsei");

export default function SuspendareaExecutariiPedepsei() {
  return <SubServicePage data={data} />;
}
