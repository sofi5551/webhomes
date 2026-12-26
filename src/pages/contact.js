import Seo from "@/components/Seo";
import Navbar from "@/components/Navbar";
import ContactHero from "@/components/contact/ContactHero";
import ContactForm from "@/components/contact/ContactForm";
import Footer from "@/components/Footer";

export default function Contact() {
  return (
    <>
      <Seo
        path="/contact"
        title="Contact Webhomes | We Buy Houses"
        description="Contact Webhomes by phone, email or form to sell your house for cash or to join our buyers list. We will get back to you as soon as possible."
      />
      <Navbar />
      <ContactHero />
      <ContactForm />
      <Footer />
    </>
  );
}
