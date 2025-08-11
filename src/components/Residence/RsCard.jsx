import React from 'react';
import Button from '../Button/Button';

const RsCard = ({ residence }) => {
  const { title, address, image, type, section, status } = residence;

  return (
    <div className='relative shadow-xl mb-6 overflow-hidden group w-full h-[500px]'>

      {/* Background image */}
      <img
        src={image}
        alt={title}
        className="w-full h-full object-cover"
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-transparent to-transparent pointer-events-none" />

      {/* Top-left text overlay */}
      <div className="flex flex-col absolute top-4 left-4 md:top-6 md:left-6 text-[#E4DFDC]">
        <h2 className="text-2xl md:text-3xl font-semibold tracking-wide">
          {title}
        </h2>

        {section === "lease" && type === "lease" && status === "live" && (
          <p className='p-2 bg-[#4A3C31] mt-2 w-fit'>Lease</p>
        )}

        {section === "sale" && type === "sale" && status === "live" && (
          <p className='p-2 bg-[#4A3C31] mt-2 w-fit'>Sale</p>
        )}
      </div>

      {/* Bottom overlay - hidden by default, shows on hover */}
      <div className="flex justify-between items-center w-full gap-8 absolute bottom-0 p-6 bg-[#4A3C31]/70 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className='flex flex-col'>
          <h1 className="text-lg md:text-2xl font-semibold">{address.street}</h1>
          <h1 className="text-lg md:text-xl font-semibold">{address.city}</h1>
          <h1 className="text-lg md:text-xl font-semibold">{address.zip}</h1>
        </div>
        <Button label="VIEW PROPERTY" color='white' />
      </div>
    </div>
  );
}

export default RsCard;
