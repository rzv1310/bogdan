import SubServicePage from "@/components/services/SubServicePage";
import { patSubService } from "@/lib/patrimoniu";

const data = patSubService("/servicii/insusirea-bunului-gasit");

export default function InsusireaBunuluiGasit() {
  return <SubServicePage data={data} />;
}
