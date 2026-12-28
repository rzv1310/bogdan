import SubServicePage from "@/components/services/SubServicePage";
import { ctaSubService } from "@/lib/criminalTrialsAppeals";

const data = ctaSubService("/en/services/preliminary-chamber");

export default function PreliminaryChamberEn() {
  return <SubServicePage data={data} />;
}
