import React from "react";
import serviceBg from "../../../assets/service1.jpg";
const Hero = () => {
  return (
    <section
      className="relative h-screen bg-cover bg-center flex items-center justify-center text-white"
      style={{ backgroundImage: `url(${serviceBg})` }}
    >
      <div className="absolute inset-0 bg-black opacity-80"></div>
      <h2 className="font-cormorant custom-taille z-10">PROPERTY MANAGEMENT</h2>
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 mb-8 text-center">
        <h3 className="font-mulish cutom-taille-1">SCROLL DOWN</h3>
      </div>
    </section>
  );
};

export default Hero;
