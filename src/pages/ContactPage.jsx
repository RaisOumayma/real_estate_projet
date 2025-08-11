
import Hero from "../components/contact/Hero";
import ContactInfo from "../components/contact/ContactInfo";
import ContactForm from "../components/contact/ContactForm";
import NavBar2 from '../components/contact/Navbar2'
import Footer from '../components/Home/Footer'

const ContactPage = () => {
  return (
    <div className="container text-center max-w-full bg-[#E4DFDC]">

      <NavBar2 />
      <Hero />
      <ContactInfo />
      <ContactForm />
      <Footer />

    </div>
  );
};

export default ContactPage;
