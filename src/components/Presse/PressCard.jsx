import React from "react";
import Button from "../Button/Button";

const PressCard = ({ press }) => {
  return (
    <div className="flex flex-col shadow-lg bg-gradient-to-br from-[#AD8F72] to-[#8b6c54]
      overflow-hidden hover:shadow-2xl hover:scale-[1.02] transition-transform duration-300
      min-w-[350px] max-w-[450px] self-start">
      
      {/* Image */}
      <div className="relative overflow-hidden group">
        <img
          src="/press.jpg"
          alt="press"
          className="w-full h-80 object-cover transform group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>

      {/* Content */}
      <div className="flex flex-col justify-between p-6 gap-5 text-[#E4DFDC] backdrop-blur-sm min-h-[200px]">
        {/* Title and Description */}
        <div>
          <h2 className="font-cormoran cutom-taille-13 mb-2 leading-tight drop-shadow-md break-words">
            {press.title}
          </h2>
          <p className="font-mulish cutom-taille-12  leading-relaxed line-clamp-3">
            {press.details}
          </p>
        </div>

        {/* Button */}
        <Button
          label="SEE MORE"
          color="white"
          className="relative overflow-hidden px-6 py-2 text-[#AD8F72]font-mulish 
          bg-white shadow-md transition-all duration-300 hover:bg-[#E4DFDC] hover:text-[#7a5a3f]
          after:content-[''] after:absolute after:inset-0 after:bg-gradient-to-r after:from-[#d2b89f] after:to-[#b49374] 
          after:opacity-0 hover:after:opacity-20 after:transition-opacity after:duration-300"
        />
      </div>
    </div>
  );
};

export default PressCard;
