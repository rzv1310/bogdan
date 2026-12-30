import SubServicePage from "@/components/services/SubServicePage";
import { patSubService } from "@/lib/patrimoniu";

const data = patSubService("/servicii/distrugere");

export default function Distrugere() {
  return <SubServicePage data={data} />;
}
