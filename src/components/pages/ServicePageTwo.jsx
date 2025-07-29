import React from "react";
import Navbar from "../contact/Navbar";
import Hero from "../../components/services/See_All/Hero";
import SectionOne from "../../components/services/See_All/SectionOne";
import SectionTwo from "../../components/services/See_All/SectionTwo";
import Footer from "../contact/Footer";

const ServicePageTwo = () => {
  return (
    <div className="container text-center max-w-full bg-[#E4DFDC]">
      <Navbar />
      <Hero />
      <SectionOne />
      <SectionTwo />
      <Footer />
    </div>
  );
};

export default ServicePageTwo;
