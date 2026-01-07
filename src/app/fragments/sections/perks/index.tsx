"use client";

import {
  RiCustomerService2Line,
  RiHandCoinLine,
  RiShieldCheckLine,
  RiTruckLine
} from "@remixicon/react";
import React from "react";


interface Perk {
  title: string;
  description: string;
  icon: React.ReactNode;
}

const PerksSection = () => {
  const perks: Perk[] = [
    {
      title: "Free Shipping",
      description: "On orders over GHS 200. Fast delivery across all regions.",
      icon: <RiTruckLine size={32} />,
    },
    {
      title: "Warranty Guaranteed",
      description: "Every battery backed by manufacturer warranty and support.",
      icon: <RiShieldCheckLine size={32} />,
    },
    {
      title: "Expert Support",
      description: "24/7 customer service and battery fit guidance available.",
      icon: <RiCustomerService2Line size={32} />,
    },
    {
      title: "Easy Returns",
      description: "30-day hassle-free return policy on all products.",
      icon: <RiHandCoinLine size={32} />,
    },
  ];

  return (
    <section id="perks" className="w-full py-10 md:py-12 px-6 lg:px-12 bg-zinc-50 dark:bg-zinc-950">
      <div className="max-w-[1920px] mx-auto">
        {/* Section Title with Decorative Line */}
        <div className="flex items-center gap-6 mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-white whitespace-nowrap">
            Why Choose Us
          </h2>
          <div className="flex-1 h-0.5 bg-linear-to-r  to-transparent via-gray-200 from-transparent" />
        </div>

        {/* Perks Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2 lg:gap-2">
          {perks.map((perk, index) => (
            <div
              key={index}
              className="group relative bg-white dark:bg-zinc-900 rounded-2xl p-6 lg:p-8 border-zinc-200 dark:border-zinc-800 hover:border-red-500 dark:hover:border-red-600 transition-all duration-300 hover:shadow-xl hover:shadow-red-600/10 hover:-translate-y-1"
            >
              {/* Icon Container */}
              <div className="mb-4 w-16 h-16 rounded-xl bg-red-100 dark:bg-red-950/30 flex items-center justify-center text-red-600 dark:text-red-500 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                {perk.icon}
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-2">
                {perk.title}
              </h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                {perk.description}
              </p>

              {/* Hover Effect - Corner Accent */}
              <div className="absolute top-0 right-0 w-20 h-20 bg-linear-to-br from-red-500/10 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            </div>
          ))}
        </div>

        {/* Optional: Trust Badge Section */}
        <div className="mt-16 flex flex-wrap items-center justify-center gap-8 md:gap-12 text-center">
          <div className="flex flex-col items-center">
            <span className="text-3xl md:text-4xl font-bold font-unbounded text-red-600 dark:text-red-500">
              10K+
            </span>
            <span className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">
              Happy Customers
            </span>
          </div>
          <div className="w-px h-12 bg-zinc-300 dark:bg-zinc-700 hidden sm:block" />
          <div className="flex flex-col items-center">
            <span className="text-3xl md:text-4xl font-bold font-unbounded text-red-600 dark:text-red-500">
              5K+
            </span>
            <span className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">
              Batteries Delivered
            </span>
          </div>
          <div className="w-px h-12 bg-zinc-300 dark:bg-zinc-700 hidden sm:block" />
          <div className="flex flex-col items-center">
            <span className="text-3xl md:text-4xl font-bold font-unbounded text-red-600 dark:text-red-500">
              99%
            </span>
            <span className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">
              Customer Satisfaction
            </span>
          </div>
          <div className="w-px h-12 bg-zinc-300 dark:bg-zinc-700 hidden sm:block" />
          <div className="flex flex-col items-center">
            <span className="text-3xl md:text-4xl font-bold font-unbounded text-red-600 dark:text-red-500">
              24/7
            </span>
            <span className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">
              Support Available
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PerksSection;
