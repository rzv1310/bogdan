import SubServicePage from "@/components/services/SubServicePage";
import ModelDescarcare from "@/components/executare/ModelDescarcare";
import { epSubService } from "@/lib/executarePedepse";

const data = epSubService("/servicii/contestatie-executare-penala", {
  MODEL3: <ModelDescarcare id={3} />,
});

export default function ContestatieExecutarePenala() {
  return <SubServicePage data={data} />;
}
