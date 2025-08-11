import React from "react";
import { Calendar } from "lucide-react";

const PodcastCardTwo = ({ podcastEpisode }) => {
  const { image, title, date, description, episode } = podcastEpisode;

  return (
    <div className="bg-gradient-to-br from-[#b49374] to-[#8c6b50] shadow-xl flex flex-col sm:flex-row max-w-4xl overflow-hidden hover:shadow-2xl hover:scale-[1.02] transition-transform duration-300">
      {/* Left Image */}
      <div className="relative w-full sm:w-56 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-56 sm:h-full object-cover transform hover:scale-110 transition-transform duration-500"
        />
        {/* Floating episode badge */}
        <span className="absolute top-4 left-4 bg-white text-[#8c6b50] px-3 py-1 text-xs font-bold rounded-full shadow-md">
          EP {episode}
        </span>
      </div>

      {/* Right Content */}
      <div className="flex flex-col justify-between p-6 flex-1 bg-white/10 backdrop-blur-md text-white">
        {/* Title */}
        <h2 className="font-cormorant cutom-taille-13 leading-snug mb-3 drop-shadow-md">
          {title}
        </h2>

        {/* Date */}
        <div className="flex items-center text-sm mb-4 opacity-90">
          <Calendar size={16} className="mr-2" />
          {date}
        </div>

        {/* Description */}
        <p className="text-sm mb-6 leading-relaxed opacity-90">{description}</p>

        {/* Button */}
        <button className="relative border border-white text-white py-2 px-5 rounded-lg overflow-hidden transition-all duration-300 hover:text-[#8c6b50] group">
          <span className="absolute inset-0 bg-white transform scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"></span>
          <span className="relative z-10">🎥 Watch This Episode</span>
        </button>
      </div>
    </div>
  );
};

export default PodcastCardTwo;
