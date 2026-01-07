"use client";

import Image from "next/image";
import {
  RiFlashlightLine,
  RiShieldCheckLine,
  RiRecycleLine,
} from "@remixicon/react";

const AboutSection = () => {
  const highlights = [
    {
      title: "Super Durable Builds",
      description:
        "Built for harsh heat, long routes, and daily stop-start driving.",
      icon: RiShieldCheckLine,
    },
    {
      title: "High Cranking Power",
      description: "Reliable starts with strong cold-cranking performance.",
      icon: RiFlashlightLine,
    },
    {
      title: "Battery Care & Recycling",
      description: "Guidance on maintenance and safe disposal for every unit.",
      icon: RiRecycleLine,
    },
  ];

  return (
    <section
      id="about"
      className="relative w-full py-16 md:py-24 px-6 lg:px-12 bg-linear-to-br from-zinc-950 via-zinc-950 to-red-950 text-white overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(220,38,38,0.2),_transparent_55%)]" />
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-red-200/80">
              About Power Jet
            </div>
            <h2 className="text-3xl md:text-5xl font-bold font-unbounded">
              Power Jet Car Batteries
              <span className="block text-red-400">Super Durable. Built to Last.</span>
            </h2>
            <p className="text-base md:text-lg text-zinc-200 max-w-xl">
              We focus on one thing: dependable car batteries. Power Jet delivers
              premium, maintenance-free options trusted by drivers, fleets, and
              workshops across Ghana.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {highlights.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-red-900/40 bg-white/5 p-4 backdrop-blur-sm"
                  >
                    <Icon size={22} className="text-red-400 mb-3" />
                    <h3 className="text-sm font-semibold text-white mb-2">
                      {item.title}
                    </h3>
                    <p className="text-xs text-zinc-300">{item.description}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-6 bg-linear-to-br from-red-700/40 to-zinc-900/10 blur-3xl rounded-full" />
            <div className="relative rounded-3xl border border-red-900/40 bg-zinc-950/60 p-6">
              <Image
                src="/media/hero2.png"
                alt="Power Jet car battery"
                width={640}
                height={640}
                className="w-full h-auto object-contain drop-shadow-2xl"
              />
              <div className="mt-6 grid grid-cols-3 gap-4 text-center">
                <div>
                  <p className="text-2xl font-bold text-red-400">12V</p>
                  <p className="text-xs text-zinc-300">Standard Voltage</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-red-400">24/7</p>
                  <p className="text-xs text-zinc-300">Support</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-red-400">60</p>
                  <p className="text-xs text-zinc-300">Month Warranty</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
