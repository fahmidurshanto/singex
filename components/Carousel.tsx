"use client";

import React, { useState, useEffect, useCallback } from "react";

export type SlideData = {
  type: "image" | "video";
  src: string;
};

const slides: SlideData[] = [
  { type: "image", src: "https://i.ibb.co.com/Z1XdN37Q/SLIDESHOW-4-1.jpg" },
  { type: "video", src: "https://singexglobal.com/web/content/464" },
  { type: "video", src: "https://singexglobal.com/web/content/475" },
  { type: "image", src: "https://i.ibb.co.com/DHFZVNgM/SLIDESHOW-3.jpg" },
  { type: "video", src: "https://singexglobal.com/web/content/464" },
];

const Carousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prevIndex) => (prevIndex === slides.length - 1 ? 0 : prevIndex + 1));
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? slides.length - 1 : prevIndex - 1));
  }, []);

  // Optional: Autoplay logic
  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(timer);
  }, [nextSlide]);

  return (
    <div className="relative w-full h-full overflow-hidden group">
      {/* Viewport & Track */}
      <div 
        className="flex w-full h-full transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {slides.map((slide, index) => (
          <div key={index} className="w-full h-full flex-shrink-0 relative">
            {slide.type === "image" ? (
              <img 
                src={slide.src} 
                alt={`Slide ${index + 1}`} 
                className="w-full h-full object-cover"
                loading={index === 0 ? "eager" : "lazy"}
              />
            ) : (
              <div className="w-full h-full bg-black">
                <video 
                  src={slide.src} 
                  autoPlay 
                  muted 
                  loop 
                  playsInline 
                  className="w-full h-full object-cover pointer-events-none"
                >
                  Your browser does not support the video tag.
                </video>
              </div>
            )}
            {/* Dark overlay to ensure text readability if overlaid */}
            <div className="absolute inset-0 bg-black/30 pointer-events-none"></div>
          </div>
        ))}
      </div>

      {/* Navigation Buttons */}
      <button 
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center rounded-full bg-white/20 backdrop-blur-md text-white hover:bg-white/40 transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100 z-20"
        aria-label="Previous Slide"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      <button 
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center rounded-full bg-white/20 backdrop-blur-md text-white hover:bg-white/40 transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100 z-20"
        aria-label="Next Slide"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-2.5 h-2.5 rounded-full transition-all ${
              currentIndex === index ? "bg-white w-8" : "bg-white/50 hover:bg-white/80"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default Carousel;
