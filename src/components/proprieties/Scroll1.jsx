import React, { useState } from 'react';
import Live1 from './Live1';
import Sold1 from './Sold1';



const Scroll1 = () => {
  const [active, setActive] = useState('live');

  return (
    <div className="w-full max-full mx-auto">
      {/* Boutons de filtre */}
      <div className="flex justify-center mb-6 mt-8 space-x-4">
        <button
          onClick={() => setActive('live')}
          className={`px-10 py-4  font-medium border transition 
            ${active === 'live' ? 'bg-[#A68E74] text-white' : 'bg-gray-200 text-gray-800'}
          `}
        >
          Live
        </button>
        <button
          onClick={() => setActive('sold')}
          className={`px-10 py-4  font-medium border transition 
            ${active === 'sold' ? 'bg-[#A68E74] text-white' : 'bg-gray-200 text-gray-800'}
          `}
        >
          Sold
        </button>
      </div>

      {/* Composant affiché dynamiquement */}
      <div>
        {active === 'live' ? <Live1 /> : <Sold1 />}
      </div>
    </div>
  );
};

export default Scroll1;
