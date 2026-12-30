import SubServicePage from "@/components/services/SubServicePage";
import { patSubService } from "@/lib/patrimoniu";

const data = patSubService("/servicii/tulburare-de-posesie");

export default function TulburareDePosesie() {
  return <SubServicePage data={data} />;
}
