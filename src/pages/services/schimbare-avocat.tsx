import SubServicePage from "@/components/services/SubServicePage";
import { conSubService } from "@/lib/consultanta";

const data = conSubService("/servicii/schimbare-avocat");

export default function SchimbareAvocat() {
  return <SubServicePage data={data} />;
}
