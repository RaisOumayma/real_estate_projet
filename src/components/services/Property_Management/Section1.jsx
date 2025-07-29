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
          EFFORTLESS PROPERTY MANAGEMENT
          <br />
          EXCEPTIONAL RESULTS
        </h2>
        <p className="font-mulish cutom-taille-3 mb-8">
          Brown & Ferguson is your trusted partner in property management,
          delivering seamless solutions that maximise your property's value. We
          take care of everything - from tenant relations to maintenance,
          ensuring your investment is well-maintained and profitable. With our
          commitment to transparency and excellence, you can enjoy the benefits
          of property ownership without the stress.
        </p>
        <button
          onClick={handleScroll}
          className="font-mulish  cutom-taille-4 border-2 border-black text-black px-6 py-3  hover:bg-[#281506] hover:text-white transition-colors duration-300"
        >
          SEE PACKAGES
        </button>
      </div>
    </section>
  );
};

export default Section1;
