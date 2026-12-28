import SubServicePage from "@/components/services/SubServicePage";
import { aiSubService } from "@/lib/aparareInstanta";

const data = aiSubService("/servicii/camera-preliminara");

export default function CameraPreliminara() {
  return <SubServicePage data={data} />;
}
