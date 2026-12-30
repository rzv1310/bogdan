import SubServicePage from "@/components/services/SubServicePage";
import { patSubService } from "@/lib/patrimoniu";

const data = patSubService("/servicii/tainuire");

export default function Tainuire() {
  return <SubServicePage data={data} />;
}
