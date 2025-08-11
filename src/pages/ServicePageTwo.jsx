
import Hero from "../components/services/See_All/Hero";
import SectionOne from "../components/services/See_All/SectionOne";
import SectionTwo from "../components/services/See_All/SectionTwo";
import NavBar2 from '../components/contact/Navbar2'
import Footer from '../components/Home/Footer'


const ServicePageTwo = () => {
  return (
    <div className="container text-center max-w-full bg-[#E4DFDC]">
    
      <NavBar2 />
      <Hero />
      <SectionOne />
      <SectionTwo />
      <Footer/>
    
    </div>
  );
};

export default ServicePageTwo;
