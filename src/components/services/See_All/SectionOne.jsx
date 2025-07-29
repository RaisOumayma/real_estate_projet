import React from "react";
import all1 from "../../../assets/all1.jpg";
import all2 from "../../../assets/all2.jpg";
import all3 from "../../../assets/all3.jpg";
import all4 from "../../../assets/all4.jpg";

const Card = ({ image, title, description, buttonText }) => {
  return (
    <div className="bg-[#9F7D61] shadow-md overflow-hidden">
      <img
        src={image}
        alt={title}
        className="w-150 h-90 mx-auto mb-4 mt-8 object-cover"
      />
      <div className="p-4">
        <h2 className="font-cormorant cutom-taille-5 mb-2">{title}</h2>
        <p className="font-mulish cutom-taille-1 mb-4">{description}</p>
        <button className="bg-[#9F7D61] font-mulish cutom-taille-4 text-white border-2 border-white px-8 py-4 mb-4  hover:bg-white hover:text-[#9F7D61]">
          {buttonText}
        </button>
      </div>
    </div>
  );
};

const SectionOne = () => {
  const cards = [
    {
      image: all1,
      title: "PROPERTY MANAGEMENT",
      description:
        "Looking for a partner to manage your existing or new property portfolio. Speak to us about property management services.",
      buttonText: "LEARN MORE",
    },
    {
      image: all2,
      title: "CORPORATE SERVICES",
      description:
        "Need help navigating business setup and management in the UAE, we can help guide you on your journey to business success.",
      buttonText: "GET IN TOUCH",
    },
    {
      image: all3,
      title: "FOREIGN EXCHANGE",
      description:
        "Dealing with foreign exchange, financial markets, and venture capital investing in the UAE can seem daunting, let us help you.",
      buttonText: "GET IN TOUCH",
    },
    {
      image: all4,
      title: "PRIVATE CLIENTS",
      description:
        "Concierge services for individuals, managing wealth, health and everything in between.",
      buttonText: "GET IN TOUCH",
    },
  ];

  return (
    <div className=" w-full bg-[#E4DFDC] mx-auto px-4 py-20 mb-20 text-left">
      <h3 className="font-mulish cutom-taille-12 mb-2 mt-10">
        BROWN & FERGUSON
      </h3>
      <h1 className="font-cormorant cutom-taille-2  mb-14">
        YOUR UAE LUXURY SERVICE PARTNERS
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {cards.map((card, index) => (
          <Card
            key={index}
            image={card.image}
            title={card.title}
            description={card.description}
            buttonText={card.buttonText}
          />
        ))}
      </div>
    </div>
  );
};

export default SectionOne;
