import Seo from "@/components/Seo";
import Navbar from "@/components/Navbar";
import OfferHero from "@/components/get-my-offer/OfferHero";
import {
  AboutWebHomes,
  BuyingAreas,
  OfferHowItWorks,
  OfferCta,
} from "@/components/get-my-offer/OfferSections";
import Testimonials from "@/components/home/Testimonials";
import Footer from "@/components/Footer";

export default function GetMyOffer() {
  return (
    <>
      <Seo
        path="/get-my-offer"
        title="Get a Cash Offer for Your House | Sell As-Is | Webhomes"
        description="Tell us about your property and get a no-obligation cash offer range. We buy houses as-is in FL, TN, AL, TX, GA, NC, SC and MI. No repairs needed."
      />
      <Navbar />
      <OfferHero />
      <AboutWebHomes />
      <BuyingAreas />
      <OfferHowItWorks />
      <OfferCta />
      <Testimonials />
      <Footer />
    </>
  );
}
