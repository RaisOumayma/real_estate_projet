import React from 'react';
import Button from '../Button/Button';

const PodcastCard = ({ podcast }) => {
  return (
    <div className="relative shadow-xl mb-6 overflow-hidden w-full group hover:shadow-2xl transition-shadow duration-300 max-w-4xl mx-auto">
      {/* Video */}
      <video
        src="/episode.mp4"
        className="w-full h-[420px] sm:h-[450px] md:h-[480px] lg:h-[500px] object-cover transform group-hover:scale-105 transition-transform duration-500"
        muted
        loop
        autoPlay
      ></video>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent pointer-events-none" />

      {/* Play Icon Overlay */}
      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center bg-white/30 backdrop-blur-md shadow-lg hover:scale-110 transition-transform duration-300 text-3xl sm:text-4xl">
          ▶️
        </div>
      </div>

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 flex flex-col justify-start text-[#E4DFDC] z-10 space-y-2 sm:space-y-3 md:space-y-4">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold drop-shadow-md">
          {podcast.episode}
        </h2>
        <h1 className="text-base sm:text-lg md:text-xl font-light opacity-90">
          {podcast.title}
        </h1>

        <Button
          label="WATCH THIS EPISODE"
          color="white"
          className="px-5 sm:px-6 py-2 bg-white text-[#4A3C31] font-semibold 
          shadow-md hover:bg-[#E4DFDC] hover:text-[#7a5a3f] 
          transition-all duration-300 text-sm sm:text-base"
        />
      </div>
    </div>
  );
};

export default PodcastCard;
