import React from "react";
import { FaInstagram } from "react-icons/fa";

// Liste des Reels Instagram à intégrer
const instagramReels = [
  {
    id: 1,
    url: "https://www.instagram.com/reel/XXXXXXXXXX/embed",
    title: "Reel 1",
  },
  {
    id: 2,
    url: "https://www.instagram.com/reel/XXXXXXXXXX/embed",
    title: "Reel 2",
  },
  {
    id: 3,
    url: "https://www.instagram.com/reel/XXXXXXXXXX/embed",
    title: "Reel 3",
  },
  {
    id: 4,
    url: "https://www.instagram.com/reel/XXXXXXXXXX/embed",
    title: "Reel 4",
  },
  {
    id: 5,
    url: "https://www.instagram.com/reel/XXXXXXXXXX/embed",
    title: "Reel 5",
  },
  {
    id: 6,
    url: "https://www.instagram.com/reel/XXXXXXXXXX/embed",
    title: "Reel 6",
  },
  {
    id: 7,
    url: "https://www.instagram.com/reel/XXXXXXXXXX/embed",
    title: "Reel 7",
  },
  {
    id: 8,
    url: "https://www.instagram.com/reel/XXXXXXXXXX/embed",
    title: "Reel 8",
  },
];

const SocialMediaGallery = () => {
  return (
    <section className="py-12 text-center bg-[#E4DFDC]">
      <h2 className="cutom-taille-2 font-cormorant mb-8">SOCIAL MEDIA</h2>

      {/* Grille de reels Instagram - carré */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-4 md:px-12">
        {instagramReels.map((reel) => (
          <div
            key={reel.id}
            className="aspect-square w-full overflow-hidden rounded-md bg-black"
          >
            <iframe
              src={reel.url}
              title={reel.title}
              allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
              allowFullScreen
              className="w-full h-full border-none"
            ></iframe>
          </div>
        ))}
      </div>

      {/* Bouton vers Instagram */}
      <div className="mt-10 flex justify-center">
        <a
          href="https://www.instagram.com/votrecompte/" // Remplace avec ton compte réel
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#c2a98d] hover:bg-[#b29275] text-white px-4 py-2 rounded flex items-center gap-2"
        >
          <FaInstagram />
          <span>Follon on Instagram</span>
        </a>
      </div>
    </section>
  );
};

export default SocialMediaGallery;
