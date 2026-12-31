import SubServicePage from "@/components/services/SubServicePage";
import { conSubService } from "@/lib/consultanta";

const data = conSubService("/servicii/avocat-minori");

export default function AvocatMinori() {
  return <SubServicePage data={data} />;
}
