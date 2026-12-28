import SubServicePage from "@/components/services/SubServicePage";
import { aiSubService } from "@/lib/aparareInstanta";

const data = aiSubService("/servicii/revizuire-penala");

export default function RevizuirePenala() {
  return <SubServicePage data={data} />;
}
