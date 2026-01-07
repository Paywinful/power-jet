"use client";

import React, { useState, useEffect, useRef } from "react";

interface Testimonial {
  id: number;
  name: string;
  role: string;
  text: string;
}

const TestimonialsSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  const testimonials: Testimonial[] = [
    {
      id: 1,
      name: "Kwame Mensah",
      role: "Fleet Manager",
      text: "Reliable batteries and on-time delivery. Our fleet runs smoother because of Power Jet.",
    },
    {
      id: 2,
      name: "Ama Serwaa",
      role: "Car Enthusiast",
      text: "The starting power is consistent every morning. Strong value for money.",
    },
    {
      id: 3,
      name: "Kofi Appiah",
      role: "Workshop Owner",
      text: "Quality batteries every time. My customers are always satisfied.",
    },
    {
      id: 4,
      name: "Akua Boateng",
      role: "Taxi Driver",
      text: "Best batteries for all-day driving. Great value for money.",
    },
    {
      id: 5,
      name: "Yaw Osei",
      role: "Retailer",
      text: "Customers trust the brand and come back for more. Excellent partnership.",
    },
    {
      id: 6,
      name: "Abena Asare",
      role: "Mechanic",
      text: "Professional-grade batteries that never disappoint. Power Jet is my first choice.",
    },
    {
      id: 7,
      name: "Kwesi Darko",
      role: "Driver",
      text: "Dependable products that keep my vehicle running smoothly every day.",
    },
  ];

  // Handle scroll to update active index
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const handleScroll = () => {
      const containerRect = container.getBoundingClientRect();
      const containerCenter = containerRect.top + containerRect.height / 2;

      let closestIndex = 0;
      let closestDistance = Infinity;

      itemRefs.current.forEach((item, index) => {
        if (!item) return;
        const itemRect = item.getBoundingClientRect();
        const itemCenter = itemRect.top + itemRect.height / 2;
        const distance = Math.abs(containerCenter - itemCenter);

        if (distance < closestDistance) {
          closestDistance = distance;
          closestIndex = index;
        }
      });

      setActiveIndex(closestIndex);
    };

    container.addEventListener("scroll", handleScroll);
    handleScroll(); // Initial check

    return () => container.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToIndex = (index: number) => {
    const item = itemRefs.current[index];
    if (!item || !scrollContainerRef.current) return;

    const container = scrollContainerRef.current;
    const containerRect = container.getBoundingClientRect();
    const itemRect = item.getBoundingClientRect();

    const scrollTop =
      item.offsetTop -
      container.offsetTop -
      containerRect.height / 2 +
      itemRect.height / 2;

    container.scrollTo({
      top: scrollTop,
      behavior: "smooth",
    });
  };

  return (
    <section id="testimonials" className="relative w-full py-20 md:py-28 px-6 lg:px-12 bg-white dark:bg-zinc-900">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-3">
            Customer Stories
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-white font-unbounded">
            What Our Customers Say
          </h2>
        </div>

        {/* Main Container with Scroll */}
        <div className="relative">
          {/* Fade Overlays */}
          <div className="absolute top-0 left-0 right-0 h-32 bg-linear-to-b from-white dark:from-zinc-900 to-transparent pointer-events-none z-10" />
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-linear-to-t from-white dark:from-zinc-900 to-transparent pointer-events-none z-10" />

          {/* Scroll Container */}
          <div
            ref={scrollContainerRef}
            className="relative h-[500px] overflow-y-scroll scrollbar-hide"
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
            }}
          >
            {/* Timeline Line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-zinc-200 dark:bg-zinc-800 md:-translate-x-1/2" />

            {/* Testimonials */}
            <div className="relative pt-48 pb-48 space-y-16">
              {testimonials.map((testimonial, index) => {
                const isLeft = index % 2 === 0;
                const isActive = index === activeIndex;

                return (
                  <div
                    key={testimonial.id}
                    ref={(el) => {
                      itemRefs.current[index] = el;
                    }}
                    className="relative"
                  >
                    {/* Timeline Dot */}
                    <div className="absolute left-8 md:left-1/2 top-1/2 -translate-y-1/2 md:-translate-x-1/2 z-20">
                      <div
                        className={`w-3 h-3 rounded-full transition-all duration-500 ${
                          isActive
                            ? "bg-red-600 dark:bg-red-400 scale-150 ring-4 ring-red-100 dark:ring-red-900/40"
                            : "bg-zinc-300 dark:bg-zinc-700"
                        }`}
                      />
                    </div>

                    {/* Content Card */}
                    <div
                      className={`ml-16 md:ml-0 md:w-[calc(50%-3rem)] ${
                        isLeft ? "md:mr-auto" : "md:ml-auto"
                      }`}
                    >
                      <div
                        className={`relative p-4 md:p-6 bg-white dark:bg-zinc-800 rounded-2xl border transition-all duration-500 ${
                          isActive
                            ? "border-zinc-600 dark:border-white shadow-lg opacity-100 scale-100"
                            : "border-zinc-200 dark:border-zinc-800 opacity-40 scale-95"
                        }`}
                      >
                        {/* Quote */}
                        <p className="text-zinc-700 dark:text-zinc-300 text-sm md:text-base leading-relaxed mb-4">
                          &quot;{testimonial.text}&quot;
                        </p>

                        {/* Author */}
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-zinc-900 dark:bg-white flex items-center justify-center">
                            <span className="text-white dark:text-zinc-900 font-semibold text-sm">
                              {testimonial.name.charAt(0)}
                            </span>
                          </div>
                          <div>
                            <p className="font-medium text-zinc-900 dark:text-white text-sm">
                              {testimonial.name}
                            </p>
                            <p className="text-xs text-zinc-500 dark:text-zinc-400">
                              {testimonial.role}
                            </p>
                          </div>
                        </div>

                        {/* Connector Line */}
                        <div
                          className={`hidden md:block absolute top-1/2 -translate-y-1/2 w-8 h-px bg-zinc-200 dark:bg-zinc-800 ${
                            isLeft ? "left-full" : "right-full"
                          }`}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Navigation Dots */}
          <div className="flex justify-center items-center gap-1.5 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => scrollToIndex(index)}
                className={`rounded-full transition-all duration-300 ${
                  index === activeIndex
                    ? "w-6 h-1.5 bg-red-600 dark:bg-red-400"
                    : "w-1.5 h-1.5 bg-zinc-300 dark:bg-zinc-700 hover:bg-zinc-400 dark:hover:bg-zinc-600"
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Hint */}
      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
};

export default TestimonialsSection;
