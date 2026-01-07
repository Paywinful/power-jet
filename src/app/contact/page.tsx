"use client";

import { useState } from "react";
import NavigationFragment from "@/app/fragments/ui/navigation.bar";
import { FooterFragment } from "@/app/fragments";
import { Button } from "@/components/button";
import {
  RiMapPinLine,
  RiPhoneLine,
  RiMailLine,
  RiTimeLine,
  RiWhatsappLine,
  RiFacebookCircleLine,
  RiInstagramLine,
  RiTwitterXLine,
} from "@remixicon/react";
import { phone } from "@/helper/functions";

const contactInfo = [
  {
    icon: RiMapPinLine,
    title: "Visit Our Store",
    details: ["Tema Community 23", "Tema, Metropolis", "Ghana"],
    link: "https://maps.google.com/?q=Tema+Metropolis+Ghana",
  },
  {
    icon: RiPhoneLine,
    title: "Call Us",
    details: ["+233 801 234 5678", "+233 809 876 5432"],
    link: `tel:${phone}`,
  },
  {
    icon: RiMailLine,
    title: "Email Us",
    details: ["sales@jetpower.ng", "support@jetpower.ng"],
    link: "mailto:sales@jetpower.ng",
  },
  {
    icon: RiTimeLine,
    title: "Business Hours",
    details: [
      "Mon - Fri: 8:00 AM - 6:00 PM",
      "Sat: 9:00 AM - 4:00 PM",
      "Sun: Closed",
    ],
    link: null,
  },
];

const socialLinks = [
  {
    icon: RiWhatsappLine,
    name: "WhatsApp",
    link: `https://wa.me/${phone}`,
    color: "text-green-600",
  },
  {
    icon: RiFacebookCircleLine,
    name: "Facebook",
    link: "https://facebook.com/jetpower",
    color: "text-blue-600",
  },
  {
    icon: RiInstagramLine,
    name: "Instagram",
    link: "https://instagram.com/jetpower",
    color: "text-pink-600",
  },
  {
    icon: RiTwitterXLine,
    name: "Twitter",
    link: "https://twitter.com/jetpower",
    color: "text-zinc-900 dark:text-white",
  },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // WhatsApp integration for contact form
    const message = encodeURIComponent(
      `New Contact Form Submission:\n\nName: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nSubject: ${formData.subject}\n\nMessage:\n${formData.message}`
    );

    // Simulate form submission
    setTimeout(() => {
      window.open(
        `https://api.whatsapp.com/send?phone=${phone}&text=${message}`,
        "_blank"
      );
      setIsSubmitting(false);

      // Reset form
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      });
    }, 500);
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="flex flex-col min-h-screen">
      <NavigationFragment />

      {/* Hero Section */}
      <section className="relative bg-linear-to-br from-zinc-950 via-red-900 to-zinc-950 text-white py-20 overflow-hidden">
        <div className="absolute inset-0 bg-[url('/media/auth-pattern.png')] opacity-10"></div>
        <div className="container mx-auto px-4 relative z-10  text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Get In Touch</h1>
          <p className="text-xl text-emerald-100 max-w-2xl mx-auto">
            Have questions about our products or services? We&apos;re here to help
            you find the perfect automotive solutions.
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="bg-zinc-50 dark:bg-zinc-950 py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {contactInfo.map((info, idx) => (
              <div
                key={idx}
                className="bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 p-6 hover:shadow-lg transition-shadow"
              >
                <div className="bg-red-100 dark:bg-red-900/30 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <info.icon className="w-6 h-6 text-red-600 dark:text-red-400" />
                </div>
                <h3 className="font-semibold text-lg mb-3 text-zinc-900 dark:text-white">
                  {info.title}
                </h3>
                {info.details.map((detail, detailIdx) => (
                  <p
                    key={detailIdx}
                    className="text-zinc-600 dark:text-zinc-400 text-sm mb-1"
                  >
                    {detail}
                  </p>
                ))}
                {info.link && (
                  <a
                    href={info.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-3 text-red-600 dark:text-red-400 text-sm font-medium hover:underline"
                  >
                    {info.title === "Visit Our Store"
                      ? "Get Directions →"
                      : "Contact →"}
                  </a>
                )}
              </div>
            ))}
          </div>

          {/* Main Contact Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Contact Form */}
            <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-dotted border-zinc-200 dark:border-zinc-800 p-8">
              <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-2">
                Send Us a Message
              </h2>
              <p className="text-zinc-600 dark:text-zinc-400 mb-6">
                Fill out the form below and we&apos;ll get back to you as soon as
                possible.
              </p>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2"
                    >
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border text-sm border-zinc-300 dark:border-zinc-700 rounded-lg bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white focus:outline-none focus:ring-[1px] focus:ring-gray-400 dark:focus:ring-emerald-400"
                      placeholder="John Doe"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2"
                    >
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border text-sm border-zinc-300 dark:border-zinc-700 rounded-lg bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white focus:outline-none focus:ring-[1px] focus:ring-gray-400 dark:focus:ring-emerald-400"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2"
                    >
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border text-sm border-zinc-300 dark:border-zinc-700 rounded-lg bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white focus:outline-none focus:ring-[1px] focus:ring-gray-400 dark:focus:ring-emerald-400"
                      placeholder="+234 800 000 0000"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="subject"
                      className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2"
                    >
                      Subject *
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      required
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border text-sm border-zinc-300 dark:border-zinc-700 rounded-lg bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white focus:outline-none focus:ring-[1px] focus:ring-gray-400 dark:focus:ring-emerald-400"
                    >
                      <option value="">Select a subject</option>
                      <option value="product-inquiry">Product Inquiry</option>
                      <option value="order-status">Order Status</option>
                      <option value="technical-support">
                        Technical Support
                      </option>
                      <option value="warranty-claim">Warranty Claim</option>
                      <option value="partnership">
                        Partnership Opportunities
                      </option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2"
                  >
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    rows={6}
                    className="w-full px-4 py-3 border text-sm border-zinc-300 dark:border-zinc-700 rounded-lg bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white focus:outline-none focus:ring-[1px] focus:ring-gray-400 dark:focus:ring-emerald-400 resize-none"
                    placeholder="Tell us how we can help you..."
                  />
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  className="w-full py-3 bg-[#212a20] hover:bg-opacity-95 rounded-2xl "
                  isLoading={isSubmitting}
                  loadingText="Sending..."
                >
                  Send Message via WhatsApp
                </Button>

                <p className="text-xs text-zinc-500 dark:text-zinc-400 text-center">
                  By submitting this form, your message will be sent via
                  WhatsApp for faster response.
                </p>
              </form>
            </div>

            {/* Map */}
            <div className="bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 overflow-hidden">
              <div className="h-full min-h-[500px]">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3970.8377847622916!2d0.009487!3d5.595959!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xfdf81023d61c0bf%3A0x396d951fa2eec97d!2sPower%20Jet%20Car%20Batteries!5e0!3m2!1sen!2sgh!4v1710000000000!5m2!1sen!2sgh"
                  width="100%"
                  height="100%"
                  style={{ border: 0, minHeight: "500px" }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Power Jet Location Map - Power Jet Car Batteries, Sakumono, Tema, Ghana"
                  className="dark:invert dark:hue-rotate-180"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Media & Quick Contact */}
      <section className="bg-white dark:bg-zinc-900 py-16 border-t border-zinc-200 dark:border-zinc-800">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold text-zinc-900 dark:text-white mb-4">
                Connect With Us
              </h2>
              <p className="text-lg text-zinc-600 dark:text-zinc-400">
                Follow us on social media for updates, promotions, and
                automotive tips
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
              {socialLinks.map((social, idx) => (
                <a
                  key={idx}
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center justify-center p-6 bg-zinc-50 dark:bg-zinc-800 rounded-2xl border border-dashed border-zinc-200 dark:border-zinc-700 hover:shadow-lg transition-all hover:-translate-y group"
                >
                  <social.icon
                    className={`w-10 h-10 mb-3 text-gray-500 hover:${social.color} dark:opacity-90 group-hover:scale-100 transition-transform`}
                  />
                  <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                    {social.name}
                  </span>
                </a>
              ))}
            </div>

            {/* Quick WhatsApp CTA */}
            <div className="bg-linear-to-r from-green-600 to-green-500 text-white rounded-xl p-8 text-center">
              <RiWhatsappLine className="w-16 h-16 mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-2">
                Need Immediate Assistance?
              </h3>
              <p className="text-green-100 mb-6">
                Chat with us on WhatsApp for instant support and product
                recommendations
              </p>
              <Button
                variant="light"
                className="text-sm px-6 py-2.5 rounded-2xl hover:bg-opacity-90 cursor-pointer"
                onClick={() => window.open(`https://wa.me/${phone}`, "_blank")}
              >
                Start WhatsApp Chat
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Preview */}
      <section className="bg-zinc-50 dark:bg-zinc-950 py-16 border-t border-zinc-200 dark:border-zinc-800">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-zinc-900 dark:text-white mb-4">
              Looking for Quick Answers?
            </h2>
            <p className="text-lg text-zinc-600 dark:text-zinc-400 mb-8">
              Check out our comprehensive FAQ section for instant answers to
              common questions
            </p>
            <Button
              onClick={() => {
                window.location.href = "/#faqs";
              }}
              variant="secondary"
              className="text-sm rounded-2xl px-8 py-3"
            >
              View FAQs
            </Button>
          </div>
        </div>
      </section>

      <FooterFragment />
    </div>
  );
}
