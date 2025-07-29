import React from "react";

const Section4 = () => {
  return (
    <section className="py-10 bg-[#E4DFDC] ">
      <div className="flex flex-col md:flex-row  items-stretch   px-4 md:px-8">
        <div className="w-full md:w-full bg-[#281506] shadow-lg  overflow-hidden">
          <div className="font-cormorant  py-6 text-left px-8 ">
            <h1 className="cutom-taille-5 mb-6">ADDITIONAL SERVICES</h1>
            <h2 className="cutom-taille-7">
              Registering a dispute with Dubai Land Department - AED 6,000 + 5%
              VAT
            </h2>
          </div>
          <div className="px-8">
            <h3 className="font-mulish text-left cutom-taille-6 mb-4 ">
              Includes:
            </h3>
            <ul className="list-disc list-inside font-mulish cutom-taille-6 ml-5 text-black mb-6 space-y-2 text-left">
              <li>
                Legal drafting, translating and notarising Power of Attorney
                document
              </li>
              <li>Legal drafting, translating and sending one Legal Notice</li>
              <li>Collecting all relevant documents</li>
              <li>
                Opening a case with the Rental Dispute Center (costs for
                translation, DLD fees and other fees relating to DLD not
                included)
              </li>
              <li>
                Guidance once Dispute is opened – including online account with
                DLD
              </li>
              <li>
                Please note a POA in Real Estate cannot represent you in court,
                however, we can guide and help once the case is registered
              </li>
            </ul>
          </div>
          <div className="font-cormorant  py-6 text-left px-8 ">
            <h2 className="cutom-taille-7">
              Sending a legal notice - AED 3,500 + 5% VAT
            </h2>
          </div>
          <div className="px-8">
            <h3 className="font-mulish text-left cutom-taille-6 mb-4 ">
              Includes:
            </h3>
            <ul className="list-disc list-inside font-mulish cutom-taille-6 ml-5 text-black mb-6 space-y-2 text-left">
              <li>
                Legal drafting, translating and notarising Power of Attorney
                document
              </li>
              <li>Legal drafting, translating and sending one legal notice</li>
              <li>Collecting all relevant documents</li>
            </ul>
          </div>
          <div className="bg-white m-8 py-6 flex d-flex justify-between px-6">
            <h2 className="font-cormorant cutom-taille-9">
              Speak to us about a bespoke plan to manage your portfolio
            </h2>
            <button className=" font-mulish cutom-taille-4 bg-white border-2 border-black text-black px-6 py-4  hover:bg-[#281506]  hover:text-white transition duration-200">
              GET IN TOUCH
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Section4;
