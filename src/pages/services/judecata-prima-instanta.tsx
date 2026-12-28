import SubServicePage from "@/components/services/SubServicePage";
import { aiSubService } from "@/lib/aparareInstanta";

const data = aiSubService("/servicii/judecata-prima-instanta");

export default function JudecataPrimaInstanta() {
  return <SubServicePage data={data} />;
}
