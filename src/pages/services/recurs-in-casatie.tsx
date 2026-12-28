import SubServicePage from "@/components/services/SubServicePage";
import { aiSubService } from "@/lib/aparareInstanta";

const data = aiSubService("/servicii/recurs-in-casatie");

export default function RecursInCasatie() {
  return <SubServicePage data={data} />;
}
