import React from 'react'
import RsCard from './RsCard'
import res from '../../assets/res.jpg';   
import res1 from '../../assets/res1.jpg'; 
 const residences= [
  {
    id: 1,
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
    id: 2,
    title: "Bureau à Louer",
    price: "€2,000/mois",
    image: res1,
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
    id: 3,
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
    id: 4,
    title: "Entrepôt Spacieux",
    price: "€3,500/mois",
    image: res1,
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
    id: 5,
    title: "Studio Étudiant",
    price: "€650/mois",
    image: res1,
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
    id: 6,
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

const RsCardList = ({section}) => {
  const filteredResidences = residences.filter(
    (residence) => residence.type === section
  );
  return (
    <div className='flex flex-wrap justify-center md:justify-between' >

{filteredResidences.map((residence, index) => (
        <div
          key={residence.id || index}
           className='w-full md:w-1/3 px-2'
         
        >
          <RsCard residence={residence} index={index} section={section} />
        </div>
      ))}
      
    </div>
  )
}

export default RsCardList