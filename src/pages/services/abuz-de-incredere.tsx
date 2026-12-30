import SubServicePage from "@/components/services/SubServicePage";
import { patSubService } from "@/lib/patrimoniu";

const data = patSubService("/servicii/abuz-de-incredere");

export default function AbuzDeIncredere() {
  return <SubServicePage data={data} />;
}
