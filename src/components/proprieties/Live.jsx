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
    status: "live",
    category: "Residential",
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
    status: "sold",
    category: "Residential",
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
    status: "live",
    category: "Commercial",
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
    section: "lease",
    type: "lease",
    status: "live",
    category: "Residential",
    address: {
      street: "Chemin des Bois",
      city: "Dijon",
      zip: "21000",
    },
  },
  {
    id: 5,
    title: "Loft Industriel",
    price: "€510,000",
    image: res,
    description: "Loft spacieux style industriel rénové.",
    section: "sale",
    type: "sale",
    status: "live",
    category: "Commercial",
    address: {
      street: "22 Rue des Forges",
      city: "Lille",
      zip: "59000",
    },
  },
  {
    id: 6,
    title: "Bureau à Louer",
    price: "€2,000/mois",
    image: res,
    description: "Espace bureau moderne en plein centre-ville.",
    section: "lease",
    type: "lease",
    status: "live",
    category: "Commercial",
    address: {
      street: "100 Boulevard Haussmann",
      city: "Paris",
      zip: "75008",
    },
  },
  {
    id: 7,
    title: "Maison de Ville",
    price: "€390,000",
    image: res,
    description: "Charmante maison avec petit jardin.",
    section: "sale",
    type: "sale",
    status: "sold",
    category: "Residential",
    address: {
      street: "8 Rue des Lilas",
      city: "Strasbourg",
      zip: "67000",
    },
  },
  {
    id: 8,
    title: "Entrepôt Spacieux",
    price: "€3,500/mois",
    image: res,
    description: "Idéal pour stockage ou logistique.",
    section: "lease",
    type: "lease",
    status: "live",
    category: "Commercial",
    address: {
      street: "Zone Industrielle Nord",
      city: "Marseille",
      zip: "13000",
    },
  },
  {
    id: 9,
    title: "Studio Étudiant",
    price: "€650/mois",
    image: res,
    description: "Près des universités et transports.",
    section: "lease",
    type: "lease",
    status: "sold",
    category: "Residential",
    address: {
      street: "15 Rue des Études",
      city: "Montpellier",
      zip: "34000",
    },
  },
  {
    id: 10,
    title: "Local Commercial",
    price: "€750,000",
    image: res,
    description: "Excellent emplacement pour boutique.",
    section: "sale",
    type: "sale",
    status: "sold",
    category: "Commercial",
    address: {
      street: "Rue du Commerce",
      city: "Bordeaux",
      zip: "33000",
    },
  },
];

const Live = () => {
      const navigate = useNavigate();
      const saleLiveCards = cards.filter(
       (card) => card.type === 'sale' && card.status === 'live'
     );
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-8">
      {saleLiveCards .map((card) => (
        <div
          key={card.id}
          className="relative group w-full h-130 rounded-lg shadow-xl overflow-hidden"
        >
          {/* Image en absolute */}
          <img
            src={card.image}
            alt={card.title}
            className="absolute inset-0 w-full h-full object-cover"
          />

          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-transparent to-transparent pointer-events-none" />

          {/* Top-left text */}
          <div className="absolute top-4 left-4 text-[#E4DFDC] flex flex-col">
            <h2 className="text-2xl md:text-3xl font-cormorant tracking-wide">
              {card.title}
            </h2>
          </div>

          {/* Bande de détails en bas - visible uniquement au hover */}
          <div className="absolute bottom-0 left-0 right-0 bg-[#4A3C31]/80 text-white p-4 flex justify-between items-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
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
export default Live;