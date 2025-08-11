import React from "react";

import Hero from "../components/services/Property_Management/Hero";
import Section1 from "../components/services/Property_Management/Section1";
import Section2 from "../components/services/Property_Management/Section2";
import Section3 from "../components/services/Property_Management/Section3";
import Section4 from "../components/services/Property_Management/Section4";
import NavBar2 from '../components/contact/Navbar2'
import Footer from '../components/Home/Footer'


const ServicePageOne = () => {
  return (
    <div className="container text-center max-w-full bg-[#E4DFDC]">

      <NavBar2/>
      <Hero />
      <Section1 />
      <Section2 />
      <Section3 />
      <Section4 />
      <Footer />
   
    </div>
  );
};

export default ServicePageOne;
