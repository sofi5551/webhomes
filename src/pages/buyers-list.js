import Seo from "@/components/Seo";
import Navbar from "@/components/Navbar";
import BuyersListHero from "@/components/buyers-list/BuyersListHero";
import BuyersListForm from "@/components/buyers-list/BuyersListForm";
import Testimonials from "@/components/home/Testimonials";
import Footer from "@/components/Footer";

export default function BuyersList() {
  return (
    <>
      <Seo
        path="/buyers-list"
        title="Join the Cash Buyers List | Investment Properties | Webhomes"
        description="Join the Webhomes cash buyers list to hear about investment properties we have for sale. Sign up with your details and we will be in touch."
      />
      <Navbar />
      <BuyersListHero />
      <BuyersListForm />
      <Testimonials bgColor="#F0F0F0" cardBg="#ffffff" />
      <Footer />
    </>
  );
}
