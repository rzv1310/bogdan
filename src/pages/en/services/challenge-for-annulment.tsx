import SubServicePage from "@/components/services/SubServicePage";
import { ctaSubService } from "@/lib/criminalTrialsAppeals";

const data = ctaSubService("/en/services/challenge-for-annulment");

export default function ChallengeForAnnulmentEn() {
  return <SubServicePage data={data} />;
}
