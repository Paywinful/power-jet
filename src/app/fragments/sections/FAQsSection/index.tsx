"use client";

import React, { useState, useEffect } from "react";
import { RiAddLine, RiSubtractLine } from "@remixicon/react";
import { phone } from "@/helper/functions";


interface FAQ {
  id: number;
  question: string;
  answer: string;
  category: string;
}

const FAQsSection = () => {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [openId, setOpenId] = useState<number | null>(1);

  const categories = [
    "All",
    "Ordering",
    "Payment",
    "Products",
    "Delivery",
    "Warranty",
    "Returns",
  ];

  const faqs: FAQ[] = [
    {
      id: 1,
      question: "How do I place an order via WhatsApp?",
      answer:
        "Simply click the 'Order via WhatsApp' button on any product page. A pre-filled message will open with your product details, variant, and quantity. You can review and adjust before sending to our sales team who will confirm your order and arrange delivery.",
      category: "Ordering",
    },
    {
      id: 2,
      question: "What payment methods do you accept?",
      answer:
        "We accept mobile money (MTN, Vodafone, AirtelTigo), bank transfers, and cash on delivery for orders within Accra. Payment details will be shared after your WhatsApp order is confirmed by our team.",
      category: "Payment",
    },
    {
      id: 3,
      question: "How do I know if a product fits my vehicle?",
      answer:
        "Each battery listing includes fitment guidance. Share your vehicle's make, model, and year and our team will confirm the exact battery that fits before delivery.",
      category: "Products",
    },
    {
      id: 4,
      question: "What are your delivery options and timelines?",
      answer:
        "We offer same-day delivery within Accra for orders placed before 2 PM, next-day delivery to other regions, and nationwide courier services. Delivery fees vary by location and will be confirmed when you place your order.",
      category: "Delivery",
    },
    {
      id: 5,
      question: "Do you offer warranties on batteries?",
      answer:
        "Yes! All our batteries come with a manufacturer's warranty (6-24 months depending on the model). Warranty terms are included with each product and our team can explain coverage when you order.",
      category: "Warranty",
    },
    {
      id: 6,
      question: "Can I return or exchange a product?",
      answer:
        "Unused products in original packaging can be returned within 7 days of delivery. Exchanges for incorrect items are handled immediately. Contact us via WhatsApp with your order details and we'll arrange the return or exchange process.",
      category: "Returns",
    },
    {
      id: 7,
      question: "Do you serve businesses or fleet operators?",
      answer:
        "Absolutely! We offer bulk pricing, flexible payment terms, and priority delivery for businesses and fleet operators. Contact our team via WhatsApp to discuss your requirements and get a customized quote.",
      category: "Ordering",
    },
    {
      id: 8,
      question: "Are your products genuine and authentic?",
      answer:
        "Yes, we source all products directly from authorized distributors and manufacturers. Every item comes with authenticity guarantees, proper documentation, and full manufacturer support. We stand behind the quality of every product we sell.",
      category: "Products",
    },
    {
      id: 9,
      question: "Can I track my order after placing it?",
      answer:
        "Yes! Once your order is confirmed and shipped, our team will send you tracking information via WhatsApp. You can monitor your delivery status in real-time and contact us anytime for updates.",
      category: "Delivery",
    },
    {
      id: 10,
      question: "What if I receive a defective product?",
      answer:
        "We stand behind our products. If you receive a defective item, contact us immediately via WhatsApp with photos. We'll arrange a replacement or full refund at no extra cost to you.",
      category: "Returns",
    },
    {
      id: 11,
      question: "Do you offer installation services?",
      answer:
        "While we don't directly provide installation, we can recommend trusted mechanics and workshops in your area. Select batteries also come with fit and safety guidance.",
      category: "Products",
    },
    {
      id: 12,
      question: "How do I claim my battery warranty?",
      answer:
        "Keep your purchase receipt and warranty card. If you experience issues within the warranty period, contact us via WhatsApp with your details. We'll guide you through the warranty claim process with the manufacturer.",
      category: "Warranty",
    },
  ];

  const filteredFaqs =
    activeCategory === "All"
      ? faqs
      : faqs.filter((faq) => faq.category === activeCategory);

  // Split FAQs into two columns
  const midPoint = Math.ceil(filteredFaqs.length / 2);
  const leftColumnFaqs = filteredFaqs.slice(0, midPoint);
  const rightColumnFaqs = filteredFaqs.slice(midPoint);

  const toggleFAQ = (id: number) => {
    setOpenId(openId === id ? null : id);
  };

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
    // Find the first FAQ in this category and open it
    if (category === "All") {
      setOpenId(faqs[0].id);
    } else {
      const firstFaqInCategory = faqs.find((faq) => faq.category === category);
      if (firstFaqInCategory) {
        setOpenId(firstFaqInCategory.id);
      }
    }
  };

  // Auto-open first FAQ on mount
  useEffect(() => {
    setOpenId(faqs[0].id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const renderFAQColumn = (columnFaqs: FAQ[]) => (
    <div className="space-y-2">
      {columnFaqs.map((faq) => {
        const isOpen = openId === faq.id;

        return (
          <div
            key={faq.id}
            className={`group relative overflow-hidden rounded-none border  border-dashed transition-all duration-300 ${
              isOpen
                ? "bg-white  dark:bg-zinc-900 border-zinc-300 dark:border-zinc-700 shadow-lg shadow-zinc-200/50 dark:shadow-zinc-950/50"
                : "bg-white border-dashed dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700"
            }`}
          >
            {/* Question Button */}
            <button
              onClick={() => toggleFAQ(faq.id)}
              className="w-full text-left p-4  flex items-start justify-between gap-2 focus:outline-none focus-visible:ring-1 focus-visible:ring-red-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-zinc-900 rounded-none transition-all"
              aria-expanded={isOpen}
              aria-controls={`faq-answer-${faq.id}`}
            >
              <div className="flex-1 flex items-start gap-3">
                {/* Orange indicator on the left when active */}
                <div
                  className={`transition-all duration-300 ${
                    isOpen ? "w-1 opacity-100" : "w-0 opacity-0"
                  }`}
                >
                  <div className="w-1 h-full bg-red-600 dark:bg-red-500 rounded-full" />
                </div>

                <h3
                  className={`text-base md:text-lg font-semibold transition-colors duration-300 ${
                    isOpen
                      ? "text-zinc-900 dark:text-white"
                      : "text-zinc-800 dark:text-zinc-200 group-hover:text-zinc-900 dark:group-hover:text-white"
                  }`}
                >
                  {faq.question}
                </h3>
              </div>

              {/* Toggle Icon */}
              <div className="flex items-center gap-3 shrink-0">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                    isOpen
                      ? "bg-red-600 dark:bg-red-500 rotate-180 scale-110"
                      : "bg-zinc-100 dark:bg-zinc-800 group-hover:bg-zinc-200 dark:group-hover:bg-zinc-700"
                  }`}
                >
                  {isOpen ? (
                    <RiSubtractLine
                      size={18}
                      className="text-white transition-transform duration-300"
                    />
                  ) : (
                    <RiAddLine
                      size={18}
                      className="text-zinc-600 dark:text-zinc-400 group-hover:text-zinc-900 dark:group-hover:text-white transition-colors duration-300"
                    />
                  )}
                </div>
              </div>
            </button>

            {/* Answer */}
            <div
              id={`faq-answer-${faq.id}`}
              className={`overflow-hidden transition-all duration-500 ease-in-out ${
                isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
              }`}
              style={{
                transitionProperty: "max-height, opacity, padding",
              }}
            >
              <div className="px-5 md:px-6 pb-5 md:pb-6 pt-0">
                <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800">
                  <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-sm md:text-base">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>

            {/* Accent Line */}
            <div
              className={`absolute bottom-0 left-0 h-px bg-linear-to-r from-red-600 to-red-700 transition-all duration-500 ${
                isOpen ? "w-full" : "w-0 group-hover:w-full"
              }`}
            />
          </div>
        );
      })}
    </div>
  );

  return (
    <section id="faqs" className="relative w-full pt-0 pb-20 md:pb-28 px-6 lg:px-12 bg-linear-to-b from-white via-zinc-50 to-zinc-50 dark:from-zinc-900 dark:via-zinc-950 dark:to-zinc-950">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-3">
            Support
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-zinc-900 dark:text-white font-unbounded mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-zinc-600 dark:text-zinc-400 text-lg max-w-2xl mx-auto">
            Everything you need to know about ordering, delivery, and our
            batteries. Can&apos;t find an answer?{" "}
            <a
              href={`https://wa.me/${phone}`}
              className="text-red-600 hover:text-red-700 dark:text-red-500 dark:hover:text-red-400 font-medium underline underline-offset-4 transition-colors"
            >
              Chat with us
            </a>
            .
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10 md:mb-12">
          {categories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                onClick={() => handleCategoryChange(category)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                  isActive
                    ? "bg-red-600 text-white shadow-lg shadow-red-600/30 scale-105"
                    : "bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-800 hover:border-red-300 dark:hover:border-red-700 hover:bg-red-50 dark:hover:bg-red-950/20"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* FAQ Grid - Two Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-2  items-start">
          {/* Left Column */}
          <div>{renderFAQColumn(leftColumnFaqs)}</div>

          {/* Right Column */}
          <div>{renderFAQColumn(rightColumnFaqs)}</div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 md:mt-20 text-center p-8 md:p-10 rounded-3xl bg-linear-to-br from-red-50 to-red-100 dark:from-red-950/20 dark:to-red-950/40 border border-dashed border-red-200 dark:border-red-900">
          <h3 className="text-xl md:text-2xl font-semibold text-zinc-900 dark:text-white mb-3">
            Still Have Questions?
          </h3>
          <p className="text-zinc-600 dark:text-zinc-400 mb-6 max-w-lg mx-auto">
            Our team is ready to help you find the right battery for your
            vehicle and answer any questions you may have.
          </p>
          <a
            href="https://wa.me/233123456789?text=Hi%2C%20I%20have%20a%20question%20about%20your%20products"
            className="inline-flex items-center  gap-2 px-6 py-3 bg-[#25D366] hover:bg-opacity-95 text-white font-semibold rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-sm hover:shadow-[#25D366]/50"
          >
            <span>Chat with Support</span>
            <svg
              className="w-5 h-5"
              fill="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default FAQsSection;
