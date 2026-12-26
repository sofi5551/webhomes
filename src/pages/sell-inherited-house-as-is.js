import LandingPage from "@/components/landing/LandingPage";
import { landingPages } from "@/lib/landingPages";

export default function Page() {
  return <LandingPage page={landingPages["sell-inherited-house-as-is"]} />;
}
