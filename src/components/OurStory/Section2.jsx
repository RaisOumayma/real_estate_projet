import React from "react";
import service2Bg from "../../assets/service2.jpg";

const Section2 = () => {
  return (
    <section
      className="relative h-[80vh] bg-cover bg-center flex items-center justify-center text-white"
      style={{ backgroundImage: `url(${service2Bg})` }}
    >
      <div className="absolute inset-0 bg-black opacity-70"></div>

      <div className="relative z-10 flex flex-col items-center text-center  px-4 space-y-6">
        <h2 className="font-cormorant cutom-taille-5  ">
          SELECTIVE | EXCLUSIVE
        </h2>
        <div className="font-mulish cutom-taille-6">
          <p>
We are highly selective when it comes to the listings we represent. By curating our platform with <br /> quality listings, we guarantee an enriched and valuable experience for both buyers and sellers. <br /> Communication is at the heart of our operations, as we believe that clear and transparent <br /> communication is vital in building long-term relationships with our clients.
          </p>
          <br />
          <p>
What sets us apart is our ability to provide unparalleled exposure through our global network and <br /> featuring on Million Dollar Listing. With our extensive knowledge of various communities across <br /> the Emirates, we are dedicated to securing the best investment opportunities for our clients. We <br /> conduct thorough research, analysis, and assessment to simplify the buying process for international and local buyers.
          </p>
          <br />
          <p>
With years of experience and an exceptional track record, we firmly believe that our brand will <br /> elevate the standards of luxury real estate in the UAE. Brown and Ferguson is committed to <br /> delivering excellence, personalized service, and exceeding the expectations of our esteemed <br /> clientele.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Section2;
