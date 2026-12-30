import SubServicePage from "@/components/services/SubServicePage";
import { TheftCalculator } from "@/components/patrimoniu/TheftTools";
import { pcSubService } from "@/lib/propertyCrimes";

const data = pcSubService("/en/services/unauthorized-use-of-a-vehicle", {
  CALC: <TheftCalculator mode="vehicle" />,
});

export default function UnauthorizedUseOfAVehicleEn() {
  return <SubServicePage data={data} />;
}
