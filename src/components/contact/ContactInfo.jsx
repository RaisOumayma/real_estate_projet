import React from "react";
import logo2 from "../../assets/symbole.PNG";

const ContactInfo = () => {
  return (
    <section className="bg-[#E4DFDC] py-12 text-center ">
      <h2 className="font-cormorant cutom-taille-2 mb-20 w-full">
        START YOUR JOURNEY WITH BROWN & FERGUSON
      </h2>
      <div className="flex w-full flex-col md:flex-row justify-center items-center gap-12">
        <div className="font-mulish flex-1">
          <h3 className="cutom-taille-10">Speak to us</h3>
          <p className="cutom-taille-3">+9683569637783</p>
        </div>
        <div className="w-80  flex-1">
          <img src={logo2} alt="logo" className="w-full h-auto" />
        </div>
        <div className="font-mulish flex-1">
          <h3 className="cutom-taille-10">Email us</h3>
          <p className="cutom-taille-3">moumourais97@gmail.com</p>
        </div>
      </div>
    </section>
  );
};

export default ContactInfo;
