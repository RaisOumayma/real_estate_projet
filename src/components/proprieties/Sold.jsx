import React from 'react';
import Button from '../Button/Button';
import res from '../../assets/res.jpg';
import { useNavigate } from 'react-router-dom';

const cards = [
  {
    id: 1,
    title: "Maison Moderne",
    price: "€450,000",
    image: res,
    description: "Une belle maison moderne avec piscine.",
    section: "sale",
    type: "sale",
    address: {
      street: "10 Rue du Lac",
      city: "Lyon",
      zip: "69000",
    },
  },
  {
    id: 2,
    title: "Villa de Luxe",
    price: "€950,000",
    image: res,
    description: "Villa spacieuse avec vue sur la mer.",
    section: "sale",
    type: "sale",
    address: {
      street: "45 Avenue des Palmiers",
      city: "Nice",
      zip: "06000",
    },
  },
  {
    id: 3,
    title: "Appartement Centre-ville",
    price: "€320,000",
    image: res,
    description: "Proche de toutes commodités.",
    section: "sale",
    type: "sale",
    address: {
      street: "12 Rue Nationale",
      city: "Paris",
      zip: "75001",
    },
  },
  {
    id: 4,
    title: "Maison Campagne",
    price: "€280,000",
    image: res,
    description: "Parfaite pour les week-ends au calme.",
    section: "sale",
    type: "sale",
    address: {
      street: "Chemin des Bois",
      city: "Dijon",
      zip: "21000",
    },
  },
];

const Sold = () => {
   const navigate = useNavigate();
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-8">
      {cards.map((card) => (
        <div
          key={card.id}
          className="relative group w-full h-[500px] rounded-lg shadow-2xl overflow-hidden"
        >
          {/* Image avec ombre et filtre sombre */}
          <img
            src={card.image}
            alt={card.title}
            className="absolute inset-0 w-full h-full object-cover brightness-[0.4]"
          />

          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/40 pointer-events-none" />

          {/* Texte au centre si sold */}
          {card.section === "sale" && card.type === "sale" && (
            <div className="absolute inset-0 flex items-center justify-center z-10">
              <span className="text-white text-7xl font-cormorant  px-6 py-3 rounded-md">
                SOLD
              </span>
            </div>
          )}

          {/* Texte haut gauche */}
          <div className="absolute top-4 left-4 text-[#E4DFDC] flex flex-col z-20">
            <h2 className="text-2xl md:text-3xl font-cormorant tracking-wide">
              {card.title}
            </h2>
          </div>

          {/* Bande de détails en bas */}
          <div className="absolute bottom-0 left-0 right-0 bg-[#4A3C31]/80 text-white p-4 flex justify-between items-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
            <div>
              <h1 className="text-lg md:text-2xl font-cormorant">
                {card.address.street}
              </h1>
              <h1 className="text-lg md:text-xl font-cormorant">
                {card.address.city}
              </h1>
              <h1 className="text-lg md:text-xl font-cormorant">
                {card.address.zip}
              </h1>
            </div>
            <Button onClick={() => navigate("/viewProperty")} label="VIEW PROPERTY" color="white" />
          </div>
        </div>
      ))}
    </div>
  );
};

export default Sold;