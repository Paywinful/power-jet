"use client";

import { Button } from "@/components/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

const HeroSection = () => {
  // Carousel images - replace with your actual images
  const carouselImages = ["/media/hero.png", "/media/hero2.png"];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [progress, setProgress] = useState(0);

  const slideInterval = 5000; // 5 seconds per slide

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % carouselImages.length);
    setProgress(0);
  }, [carouselImages.length]);

  const prevSlide = useCallback(() => {
    setCurrentIndex(
      (prev) => (prev - 1 + carouselImages.length) % carouselImages.length
    );
    setProgress(0);
  }, [carouselImages.length]);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
    setProgress(0);
  };

  // Auto-play functionality
  useEffect(() => {
    if (!isPlaying) return;
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          return 0;
        }
        return prev + 100 / (slideInterval / 50);
      });
    }, 50);

    const slideTimer = setInterval(() => {
      nextSlide();
    }, slideInterval);

    return () => {
      clearInterval(progressInterval);
      clearInterval(slideTimer);
    };
  }, [isPlaying, nextSlide, slideInterval, progress]);

  return (
    <div id="hero" className="relative w-full h-screen overflow-hidden bg-linear-to-br from-zinc-950 via-zinc-950 to-red-950">
      <div className="absolute inset-0 grid grid-cols-1 md:grid-cols-2 items-center px-8 md:px-16  z-10">
        {/* Hero Caption - Left Side */}
        <div className="space-y-2 max-w-2xl">
          <h2 className="text-5xl md:text-7xl font-bold text-white leading-tight font-unbounded">
            Power Jet{" "}
            <span className="bg-linear-to-r from-red-500 to-red-700 bg-clip-text text-transparent">
              Car Batteries
            </span>
          </h2>
          <p className="text-lg md:text-base hidden text-zinc-300 leading-relaxed font-sans">
            Super durable, affordable batteries built for dependable starts and
            long-haul performance.
          </p>
          <div className="flex gap-2 pt-4">
            <Button
            onClick={() => {
                window.location.href = "/batteries";
              }}
            className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-xl hover:shadow-red-600/50">
              Shop Batteries
            </Button>
            <Button
              onClick={() => {
                window.location.href = "/contact";
              }}
              className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-xl backdrop-blur-sm transition-all duration-300 border border-white/20"
            >
              Contact Us
            </Button>
          </div>
        </div>

        {/* Spacer for mobile */}
        <div className="hidden md:block"></div>
      </div>

      {/* Slanted Carousel Section - Right Side */}
      <div
        className="absolute top-0 right-0 h-full w-full md:w-[55%] group"
        style={{
          clipPath: "polygon(15% 0, 100% 0, 100% 100%, 0% 100%)",
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Carousel Images */}
        <div className="relative w-full h-full overflow-hidden">
          {carouselImages.map((image, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
                index === currentIndex
                  ? "opacity-100 scale-100"
                  : "opacity-0 scale-110"
              }`}
            >
              <div
                className="w-full h-full bg-cover bg-center"
                style={{
                  backgroundImage: `url(${image})`,
                }}
              />
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-linear-to-l from-black/50 via-red-950/30 to-transparent" />
            </div>
          ))}

          {/* Navigation Controls - Visible on Hover */}
          <div
            className={`absolute inset-0 flex items-center justify-between px-8 transition-opacity duration-300 ${
              isHovered ? "opacity-100" : "opacity-0"
            }`}
          >
            <button
              onClick={prevSlide}
              className="p-3 rounded-full bg-white/20 backdrop-blur-md text-white hover:bg-white/30 transition-all duration-300 transform hover:scale-110"
              aria-label="Previous slide"
            >
              <ChevronLeft size={28} />
            </button>
            <button
              onClick={nextSlide}
              className="p-3 rounded-full bg-white/20 backdrop-blur-md text-white hover:bg-white/30 transition-all duration-300 transform hover:scale-110"
              aria-label="Next slide"
            >
              <ChevronRight size={28} />
            </button>
          </div>

          {/* Dot Indicators - Visible on Hover */}
          <div
            className={`absolute bottom-8 right-8 flex gap-2 transition-opacity duration-300 ${
              isHovered ? "opacity-100" : "opacity-0"
            }`}
          >
            {carouselImages.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? "w-8 bg-red-600"
                    : "w-2 bg-white/40 hover:bg-white/60"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
