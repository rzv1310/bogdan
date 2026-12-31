import SubServicePage from "@/components/services/SubServicePage";
import { conSubService } from "@/lib/consultanta";

const data = conSubService("/servicii/consultanta-penala-online");

export default function ConsultantaPenalaOnline() {
  return <SubServicePage data={data} />;
}
