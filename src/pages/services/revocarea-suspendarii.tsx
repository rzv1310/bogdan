import SubServicePage from "@/components/services/SubServicePage";
import { epSubService } from "@/lib/executarePedepse";

const data = epSubService("/servicii/revocarea-suspendarii");

export default function RevocareaSuspendarii() {
  return <SubServicePage data={data} />;
}
