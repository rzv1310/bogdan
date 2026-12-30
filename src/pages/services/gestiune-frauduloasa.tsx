import SubServicePage from "@/components/services/SubServicePage";
import { patSubService } from "@/lib/patrimoniu";

const data = patSubService("/servicii/gestiune-frauduloasa");

export default function GestiuneFrauduloasa() {
  return <SubServicePage data={data} />;
}
