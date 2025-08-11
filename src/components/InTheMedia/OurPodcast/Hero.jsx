import React from "react";
import podcastCover from "/podcastCover.jpg";

const Hero = () => {
  return (
    <section
      className="relative h-screen bg-cover bg-center flex items-center justify-center text-white"
      style={{ backgroundImage: `url(${podcastCover})` }}
    >
      {/* Overlay noir */}
      <div className="absolute inset-0 bg-black opacity-80"></div>

      {/* Contenu centré */}
      <div className="flex flex-col items-center text-center z-10 px-4">
        <h2 className="font-cormorant custom-taille mb-4">THE URBANVISTA PODCAST</h2>
        <p className="font-mulish cutom-taille-6">
          Join Zay & Cole in our podcast as we talk all things real estate, our <br />
          experiences, tips for success in UAE real estate and more. With guests <br />
          joining us to add their own experiences into the mix!
        </p>
      </div>

      {/* Texte SCROLL DOWN en bas */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 mb-8 text-center">
        <h3 className="font-mulish cutom-taille-1">SCROLL DOWN</h3>
      </div>
    </section>
  );
};

export default Hero;
