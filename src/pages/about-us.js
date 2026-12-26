import Seo from "@/components/Seo";
import Navbar from "@/components/Navbar";
import AboutHero from "@/components/about/AboutHero";
import AboutContent from "@/components/about/AboutContent";
import OurStory from "@/components/about/OurStory";
import ContactSection from "@/components/about/ContactSection";
import Footer from "@/components/Footer";

export default function AboutUs() {
  return (
    <>
      <Seo
        path="/about-us"
        title="About Webhomes | Family-Owned House Buyers"
        description="Webhomes is a family-owned real estate investment group that buys houses directly from homeowners. Learn who we are and how we work with sellers."
      />
      <Navbar />
      <AboutHero />
      <AboutContent />
      <OurStory />
      <ContactSection />
      <Footer />
    </>
  );
}
