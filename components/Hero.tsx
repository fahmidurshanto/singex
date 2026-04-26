import React from "react";
import Carousel from "./Carousel";

const Hero = () => {
  return (
    <section className="relative w-full h-screen min-h-[600px] flex items-center overflow-hidden">
      {/* Dynamic Background Carousel */}
      <div className="absolute inset-0 z-0">
        <Carousel />
      </div>
    </section>
  );
};

export default Hero;

