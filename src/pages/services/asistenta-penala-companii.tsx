import SubServicePage from "@/components/services/SubServicePage";
import { conSubService } from "@/lib/consultanta";

const data = conSubService("/servicii/asistenta-penala-companii");

export default function AsistentaPenalaCompanii() {
  return <SubServicePage data={data} />;
}
