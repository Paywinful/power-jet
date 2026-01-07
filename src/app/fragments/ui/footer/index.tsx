"use client";

import {
  RiArrowRightLine,
  RiFacebookBoxFill,
  RiInstagramFill,
  RiMailFill,
  RiMapPinFill,
  RiPhoneFill,
  RiTwitterXFill,
  RiWhatsappFill,
  RiYoutubeFill,
} from "@remixicon/react";

const FooterFragment = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: "Batteries", href: "/batteries" },
    { label: "About Power Jet", href: "/#about" },
    { label: "Contact", href: "/contact" },
  ];

  const supportLinks = [
    { label: "Fitment Lookup", href: "/fitment" },
    { label: "Installation Guides", href: "/guides" },
    { label: "Shipping & Returns", href: "/shipping" },
    { label: "Warranty Info", href: "/warranty" },
  ];

  const companyLinks = [
    { label: "About Us", href: "/#about" },
    { label: "Contact", href: "/contact" },
    { label: "Brands", href: "/brands" },
    { label: "FAQ", href: "/#faqs" },
  ];

  const socialLinks = [
    { icon: RiFacebookBoxFill, href: "#", label: "Facebook" },
    { icon: RiInstagramFill, href: "#", label: "Instagram" },
    { icon: RiTwitterXFill, href: "#", label: "Twitter" },
    { icon: RiYoutubeFill, href: "#", label: "YouTube" },
    { icon: RiWhatsappFill, href: "#", label: "WhatsApp" },
  ];

  return (
    <footer className="bg-zinc-900 dark:bg-zinc-950 text-zinc-300 border-t border-zinc-800">
      <div className="max-w-[1920px] mx-auto px-6 lg:px-12">
        {/* Main Footer Content */}
        <div className="py-12 md:py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <a
              href="/"
              className="inline-flex items-center space-x-2 group mb-4"
            >
              <div className="w-10 h-10 bg-linear-to-br from-red-600 to-red-800 rounded-lg flex items-center justify-center font-bold text-white text-xl shadow-lg shadow-red-700/30">
                PJ
              </div>
              <div>
                <span className="text-xl font-bold bg-linear-to-r from-red-600 to-red-800 bg-clip-text text-transparent">
                  Power Jet
                </span>
                <p className="text-[10px] text-zinc-500 -mt-1">
                  Super Durable Batteries
                </p>
              </div>
            </a>

            <p className="text-sm text-zinc-400 mb-6 max-w-sm">
              Your trusted source for premium car batteries. Quality products,
              expert service, and competitive prices.
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <a
                href="tel:+233207153443"
                className="flex items-center gap-2 text-sm text-zinc-400 hover:text-red-500 transition-colors duration-200 group"
              >
                <RiPhoneFill
                  size={16}
                  className="text-red-600 group-hover:scale-110 transition-transform duration-200"
                />
                <span>+233 20715443</span>
              </a>
              <a
                href="mailto:info@powerjet.com"
                className="flex items-center gap-2 text-sm text-zinc-400 hover:text-red-500 transition-colors duration-200 group"
              >
                <RiMailFill
                  size={16}
                  className="text-red-600 group-hover:scale-110 transition-transform duration-200"
                />
                <span>info@powerjet.com</span>
              </a>
              <div className="flex items-start gap-2 text-sm text-zinc-400">
                <RiMapPinFill
                  size={16}
                  className="text-red-600 mt-0.5 flex-shrink-0"
                />
                <span>Rounabout, Nii Ankrah Road Lashibi, P9 Omanyeaba Ave, Tema</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Shop
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-zinc-400 hover:text-red-500 transition-colors duration-200 inline-flex items-center group"
                  >
                    <span>{link.label}</span>
                    <RiArrowRightLine
                      size={14}
                      className="ml-1 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Support
            </h3>
            <ul className="space-y-3">
              {supportLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-zinc-400 hover:text-red-500 transition-colors duration-200 inline-flex items-center group"
                  >
                    <span>{link.label}</span>
                    <RiArrowRightLine
                      size={14}
                      className="ml-1 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Company
            </h3>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-zinc-400 hover:text-red-500 transition-colors duration-200 inline-flex items-center group"
                  >
                    <span>{link.label}</span>
                    <RiArrowRightLine
                      size={14}
                      className="ml-1 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="border-t border-zinc-800 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
            <div>
              <h3 className="text-white font-semibold text-lg mb-2">
                Subscribe to Our Newsletter
              </h3>
              <p className="text-sm text-zinc-400">
                Get exclusive deals, new product alerts, and battery tips
                delivered to your inbox.
              </p>
            </div>
            <form className="flex gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2.5 bg-zinc-800 border border-zinc-700 rounded-lg text-sm text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent transition-all duration-200"
              />
              <button
                type="submit"
                className="px-6 py-2.5 bg-linear-to-r from-red-600 to-red-700 text-white text-sm font-medium rounded-lg hover:from-red-700 hover:to-red-800 transition-all duration-200 shadow-lg shadow-red-700/20 hover:shadow-red-700/30 flex items-center gap-2 group"
              >
                <span>Subscribe</span>
                <RiArrowRightLine
                  size={16}
                  className="group-hover:translate-x-1 transition-transform duration-200"
                />
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-zinc-800 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Copyright */}
            <p className="text-sm text-zinc-500">
              (c) {currentYear} Power Jet. All rights reserved.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="w-9 h-9 rounded-lg bg-zinc-800 hover:bg-linear-to-br hover:from-red-600 hover:to-red-700 flex items-center justify-center text-zinc-400 hover:text-white transition-all duration-200 group"
                  >
                    <Icon
                      size={18}
                      className="group-hover:scale-110 transition-transform duration-200"
                    />
                  </a>
                );
              })}
            </div>

            {/* Legal Links */}
            <div className="flex items-center gap-4 text-sm text-zinc-500">
              <a
                href="/privacy"
                className="hover:text-red-500 transition-colors duration-200"
              >
                Privacy Policy
              </a>
              <span>|</span>
              <a
                href="/terms"
                className="hover:text-red-500 transition-colors duration-200"
              >
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterFragment;
