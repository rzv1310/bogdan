import SubServicePage from "@/components/services/SubServicePage";
import { iclSubService } from "@/lib/internationalCriminalLaw";

const data = iclSubService("/en/services/criminal-defense-foreigners");

export default function CriminalDefenseForeignersEn() {
  return <SubServicePage data={data} />;
}
