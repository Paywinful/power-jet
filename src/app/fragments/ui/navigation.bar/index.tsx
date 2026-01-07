"use client";

import {
  RiMenu3Fill,
  RiCloseFill,
} from "@remixicon/react";
import React, { useState, useEffect } from "react";
import GlobalSearchBar from "../searchbar";

const NavigationFragment = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  interface NavItem {
    label: string;
    href: string;
    icon?: React.ReactNode;
  }

  const _leftNavItems: Array<NavItem> = [
    {
      label: "Batteries",
      href: "/batteries",
    },
    {
      label: "About",
      href: "/#about",
    },
    {
      label: "Contact",
      href: "/contact",
    },
  ];

  const _rightNavItems: Array<NavItem> = [];

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${
          isScrolled
            ? "bg-white/95 dark:bg-zinc-900/95 backdrop-blur-lg shadow-lg shadow-black/5"
            : "bg-white/90 dark:bg-zinc-900/90 backdrop-blur-md shadow-sm"
        }`}
      >
        <div className="max-w-[1920px] mx-auto px-6 lg:px-12">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <a
              href="/"
              className="flex items-center space-x-2 group transition-transform duration-300 hover:scale-105"
            >
              <div className="w-10 h-10 bg-linear-to-br from-red-600 to-red-800 rounded-lg flex items-center justify-center font-bold text-white text-xl shadow-lg shadow-red-700/30">
                PJ
              </div>
              <div className="hidden lg:block">
                <span className="text-xl font-bold bg-linear-to-r from-red-600 to-red-800 bg-clip-text text-transparent">
                  Power Jet
                </span>
                <p className="text-[10px] text-zinc-600 dark:text-zinc-400 -mt-1">
                  Super Durable Batteries
                </p>
              </div>
            </a>

            {/* Desktop Navigation - Left Items */}
            <div className="hidden lg:flex items-center space-x-1">
              {_leftNavItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="px-4 py-2 text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:text-red-600 dark:hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-lg transition-all duration-200"
                >
                  {item.label}
                </a>
              ))}
            </div>

            {/* Center - Global Searchbar (Desktop) */}
            <div className="hidden lg:block flex-1 max-w-xl mx-8">
              <GlobalSearchBar />
            </div>

            {/* Desktop Navigation - Right Items */}
            <div className="hidden lg:flex items-center space-x-2">
              {_rightNavItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:text-red-600 dark:hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-lg transition-all duration-200 group"
                >
                  <span className="transition-transform duration-200 group-hover:scale-110">
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                  {item.label === "Cart" && (
                    <span className="ml-1 px-2 py-0.5 text-xs font-bold text-white bg-red-600 rounded-full">
                      0
                    </span>
                  )}
                </a>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <RiCloseFill
                  size={24}
                  className="text-zinc-700 dark:text-zinc-300"
                />
              ) : (
                <RiMenu3Fill
                  size={24}
                  className="text-zinc-700 dark:text-zinc-300"
                />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <div
            className="absolute top-20 left-0 right-0 bg-white dark:bg-zinc-900 shadow-2xl rounded-b-2xl mx-4 overflow-hidden max-h-[calc(100vh-6rem)] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Mobile Nav Items */}
            <div className="p-4 space-y-2">
              {/* Search Bar in Mobile Menu */}
              <div className="mb-4">
                <GlobalSearchBar />
              </div>

              <div className="border-t border-zinc-200 dark:border-zinc-800 mb-2" />

              {_leftNavItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="block px-4 py-3 text-base font-medium text-zinc-700 dark:text-zinc-300 hover:text-red-600 dark:hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-lg transition-all duration-200"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}

              <div className="border-t border-zinc-200 dark:border-zinc-800 my-2" />

              {_rightNavItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="flex items-center gap-3 px-4 py-3 text-base font-medium text-zinc-700 dark:text-zinc-300 hover:text-red-600 dark:hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-lg transition-all duration-200"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.icon}
                  <span>{item.label}</span>
                  {item.label === "Cart" && (
                    <span className="ml-auto px-2 py-0.5 text-xs font-bold text-white bg-red-600 rounded-full">
                      0
                    </span>
                  )}
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default NavigationFragment;
