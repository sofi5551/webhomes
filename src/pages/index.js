import Seo from "@/components/Seo";
import { organizationSchema } from "@/lib/seo";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/home/HeroSection";
import HowItWorks from "@/components/home/HowItWorks";
import HelpCards from "@/components/home/HelpCards";
import Testimonials from "@/components/home/Testimonials";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Seo
        path="/"
        jsonLd={organizationSchema}
        title="We Buy Houses for Cash | Sell Your House Fast | Webhomes"
        description="Sell your house as-is for cash. Get a free, no-obligation offer from Webhomes, with no repairs needed. We buy houses in FL, TN, AL, TX, GA, NC, SC and MI."
      />
      <Navbar />
      <HeroSection />
      <HowItWorks />
      <HelpCards />
      <Testimonials />
      <Footer />
    </>
  );
}
