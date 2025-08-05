import React, { useRef } from 'react';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const images = [
  '/images/res1.jpg',
  '/images/res1.jpg',
  '/images/res1.jpg',
  '/images/res1.jpg',
  '/images/res1.jpg',
  '/images/res1.jpg',
  '/images/res1.jpg',
  '/images/res1.jpg',
  '/images/res1.jpg',
  '/images/res1.jpg',
];

const Gallery = () => {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    const scrollAmount = 300;
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className="relative w-full">
      {/* Left Arrow */}
      <button
        onClick={() => scroll('left')}
        className="absolute left-2 top-1/2 transform -translate-y-1/2 z-10 bg-white/80 hover:bg-white p-2 rounded-full shadow"
      >
        <FaChevronLeft />
      </button>

      {/* Scrollable Image Row with scrollbar hidden via custom class */}
      <div
        ref={scrollRef}
        className="flex space-x-4 overflow-x-auto px-10 py-4 scroll-smooth no-scrollbar"
      >
        {images.map((src, idx) => (
          <img
            key={idx}
            src={src}
            alt={`Office view ${idx + 1}`}
            className="h-64 w-auto object-cover rounded-lg shadow-md flex-shrink-0"
          />
        ))}
      </div>

      {/* Right Arrow */}
      <button
        onClick={() => scroll('right')}
        className="absolute right-2 top-1/2 transform -translate-y-1/2 z-10 bg-white/80 hover:bg-white p-2 rounded-full shadow"
      >
        <FaChevronRight />
      </button>
    </div>
  );
};

export default Gallery;
