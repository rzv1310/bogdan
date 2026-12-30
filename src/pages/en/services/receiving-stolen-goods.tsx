import SubServicePage from "@/components/services/SubServicePage";
import { pcSubService } from "@/lib/propertyCrimes";

const data = pcSubService("/en/services/receiving-stolen-goods");

export default function ReceivingStolenGoodsEn() {
  return <SubServicePage data={data} />;
}
