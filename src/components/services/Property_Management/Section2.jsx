import React from "react";
import service2Bg from "../../../assets/service2.jpg";

const Section2 = () => {
  return (
    <section
      className="relative h-[80vh] bg-cover bg-center flex items-center justify-center text-white"
      style={{ backgroundImage: `url(${service2Bg})` }}
    >
      <div className="absolute inset-0 bg-black opacity-70"></div>

      <div className="relative z-10 flex flex-col items-center text-center  px-4 space-y-6">
        <h2 className="font-cormorant cutom-taille-5  ">
          WHAT’S IN IT FOR YOU?
        </h2>
        <div className="font-mulish cutom-taille-6">
          <p>
            Maximise your return on investment without the stress. Our
            all-in-one property management <br /> service handles everything,
            from marketing to maintenance, so you don’t have to.
          </p>
          <br />
          <p>
            With real-time updates through our smart management portal, you’ll
            always be informed, no <br /> matter where you are.
          </p>
          <br />
          <p>
            Rest easy knowing your investment and tenants are expertly cared
            for, giving you peace of mind <br /> and the freedom to focus on
            what truly matters.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Section2;
