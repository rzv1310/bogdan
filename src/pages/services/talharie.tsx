import SubServicePage from "@/components/services/SubServicePage";
import { patSubService } from "@/lib/patrimoniu";

const data = patSubService("/servicii/talharie");

export default function Talharie() {
  return <SubServicePage data={data} />;
}
