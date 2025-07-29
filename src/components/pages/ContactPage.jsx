import React from "react";
import Navbar from "../contact/Navbar";
import Hero from "../contact/Hero";
import ContactInfo from "../contact/ContactInfo";
import ContactForm from "../contact/ContactForm";
import Footer from "../contact/Footer";

const ContactPage = () => {
  return (
    <div className="container text-center max-w-full bg-[#E4DFDC]">
      <Navbar />
      <Hero />
      <ContactInfo />
      <ContactForm />
      <Footer />
    </div>
  );
};

export default ContactPage;
