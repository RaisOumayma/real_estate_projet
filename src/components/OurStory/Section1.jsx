import React from "react";

const Section1 = () => {
  const handleScroll = () => {
    const section = document.getElementById("packages");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="bg-[#E4DFDC] max-w-full px-6 py-20 text-left">
      <div className="max-w-full m-1 p-3">
        <h2 className="font-cormorant cutom-taille-2 mb-6 leading-tight">
          REAL ESTATE SERVICE WITH 
          <br />
          FLAIR
        </h2>
        <p className="font-mulish cutom-taille-3 mb-8">
A luxury boutique real estate company based in Dubai, dedicated to providing <br /> exceptional real estate services throughout the UAE. our company aims to <br /> revolutionize the industry with a fresh and tailored approach.
        </p>
        <br />
        <p className="font-mulish cutom-taille-3 mb-8">At URBANVISTA, we prioritize quality over quantity, recognizing the need for a <br /> personalized experience in the market. We strive to offer a concierge experience, <br /> ensuring that every client feels valued and taken care of. Unlike traditional methods, <br /> we do not engage in cold calling; instead, our business thrives on extensive <br /> networking and leveraging our wealth of connections.</p>
        <br />
        <p className="font-mulish cutom-taille-3 mb-8">Confidentiality is a cornerstone of our ethos, and we prioritize the privacy of our <br /> clients above all else. We are committed to staying relevant and innovative, aligning <br /> ourselves with the dynamic city of Dubai. Our team of brokers is handpicked, ensuring <br /> that only experienced professionals with a deep understanding of the industry join <br /> our ranks.</p>
      <br />
      </div>
    </section>
  );
};

export default Section1;
