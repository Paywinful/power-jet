"use client";

import NavigationFragment from "@/app/fragments/ui/navigation.bar";
import { FooterFragment } from "@/app/fragments";
import { Button } from "@/components/button";
import {
  RiShoppingCartLine,
  RiCheckLine,
  RiStarFill,
  RiFlashlightLine,
  RiTimerLine,
  RiShieldCheckLine,
} from "@remixicon/react";
import { phone } from "@/helper/functions";

const batteryProducts = [
  {
    id: 1,
    name: "Premium AGM Battery",
    sku: "BAT-AGM-001",
    price: "GHS85,000",
    rating: 4.9,
    reviews: 156,
    capacity: "70Ah",
    voltage: "12V",
    warranty: "36 months",
    features: [
      "Maintenance-free",
      "Deep cycle capability",
      "Superior cold cranking",
    ],
    applications: ["Luxury cars", "Modern vehicles", "Start-stop systems"],
  },
  {
    id: 2,
    name: "Standard Lead-Acid Battery",
    sku: "BAT-LA-002",
    price: "GHS45,000",
    rating: 4.6,
    reviews: 298,
    capacity: "65Ah",
    voltage: "12V",
    warranty: "24 months",
    features: ["Reliable performance", "Cost-effective", "Wide compatibility"],
    applications: ["Sedans", "SUVs", "Light trucks"],
  },
  {
    id: 3,
    name: "Heavy-Duty Truck Battery",
    sku: "BAT-HD-003",
    price: "GHS120,000",
    rating: 4.8,
    reviews: 87,
    capacity: "120Ah",
    voltage: "12V",
    warranty: "48 months",
    features: [
      "High cranking power",
      "Extended lifespan",
      "Vibration resistant",
    ],
    applications: ["Heavy trucks", "Commercial vehicles", "Industrial use"],
  },
  {
    id: 4,
    name: "EFB Enhanced Battery",
    sku: "BAT-EFB-004",
    price: "GHS68,000",
    rating: 4.7,
    reviews: 124,
    capacity: "68Ah",
    voltage: "12V",
    warranty: "30 months",
    features: [
      "Enhanced flooded battery",
      "Start-stop compatible",
      "Improved cycle life",
    ],
    applications: ["Modern cars", "Eco vehicles", "Urban driving"],
  },
  {
    id: 5,
    name: "Motorcycle Battery",
    sku: "BAT-MC-005",
    price: "GHS18,000",
    rating: 4.5,
    reviews: 213,
    capacity: "12Ah",
    voltage: "12V",
    warranty: "18 months",
    features: ["Compact design", "Quick charging", "Leak-proof"],
    applications: ["Motorcycles", "Scooters", "ATVs"],
  },
  {
    id: 6,
    name: "Lithium-Ion Performance Battery",
    sku: "BAT-LI-006",
    price: "GHS150,000",
    rating: 4.9,
    reviews: 45,
    capacity: "75Ah",
    voltage: "12V",
    warranty: "60 months",
    features: [
      "Lightweight",
      "Fast charging",
      "Long lifespan",
      "High efficiency",
    ],
    applications: ["Performance cars", "Electric vehicles", "Racing"],
  },
];

const batterySpecs = [
  {
    icon: RiFlashlightLine,
    title: "High Performance",
    description: "Superior cold cranking amps for reliable starts",
  },
  {
    icon: RiTimerLine,
    title: "Long Lasting",
    description: "Extended lifespan with proper maintenance",
  },
  {
    icon: RiShieldCheckLine,
    title: "Warranty Protected",
    description: "Up to 5-year warranty on select models",
  },
];

const BatteryProductCard = ({
  product,
}: {
  product: (typeof batteryProducts)[0];
}) => {
  const handleWhatsAppOrder = () => {
    const message = encodeURIComponent(
      `Hi — I'd like to order: ${product.name} (SKU: ${product.sku}), Capacity: ${product.capacity}, Price: ${product.price}. Please confirm availability and shipping.`
    );
    window.open(
      `https://api.whatsapp.com/send?phone=${phone}&text=${message}`,
      "_blank"
    );
  };

  return (
    <div className="group bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
      {/* Product Image */}
      <div className="relative aspect-4/3 bg-linear-to-br from-zinc-100 to-zinc-200 dark:from-zinc-800 dark:to-zinc-700 overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center p-8">
          <div className="w-3/4 h-3/4 bg-zinc-800 dark:bg-zinc-600 rounded-lg flex items-center justify-center text-white">
            {/* Placeholder - replace with actual battery images */}
            <span className="text-sm font-mono">{product.capacity}</span>
          </div>
        </div>
        {/* Rating Badge */}
        <div className="absolute top-3 right-3 bg-white dark:bg-zinc-900 px-2 py-1 rounded-lg shadow-lg flex items-center gap-1">
          <RiStarFill className="w-4 h-4 text-yellow-500" />
          <span className="text-sm font-semibold text-zinc-900 dark:text-white">
            {product.rating}
          </span>
        </div>
        {/* Warranty Badge */}
        <div className="absolute bottom-3 left-3 text-red-600 bg-white px-3 py-1 rounded-full border border-red-100  text-xs font-semibold">
          {product.warranty} warranty
        </div>
      </div>

      {/* Product Details */}
      <div className="p-5">
        <h3 className="font-semibold text-lg text-zinc-900 dark:text-white mb-1 group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors">
          {product.name}
        </h3>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-3">
          SKU: {product.sku}
        </p>

        {/* Specs */}
        <div className="grid grid-cols-2 gap-3 mb-4 p-3 bg-zinc-50 dark:bg-zinc-800 rounded-lg">
          <div>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">Capacity</p>
            <p className="font-semibold text-zinc-900 dark:text-white">
              {product.capacity}
            </p>
          </div>
          <div>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">Voltage</p>
            <p className="font-semibold text-zinc-900 dark:text-white">
              {product.voltage}
            </p>
          </div>
        </div>

        {/* Features */}
        <ul className="space-y-1.5 mb-4">
          {product.features.map((feature, idx) => (
            <li
              key={idx}
              className="flex items-start gap-2 text-sm text-zinc-600 dark:text-zinc-300"
            >
              <RiCheckLine className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        {/* Applications */}
        <div className="mb-4">
          <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-2">
            Best For:
          </p>
          <div className="flex flex-wrap gap-1.5">
            {product.applications.map((app, idx) => (
              <span
                key={idx}
                className="px-2 py-1 bg-zinc-100 dark:bg-zinc-800 text-xs text-zinc-700 dark:text-zinc-300 rounded"
              >
                {app}
              </span>
            ))}
          </div>
        </div>

        {/* Price and CTA */}
        <div className="flex items-center justify-between pt-4 border-t border-zinc-200 dark:border-zinc-800">
          <div>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">Price</p>
            <p className="text-2xl font-bold text-zinc-900 dark:text-white">
              {product.price}
            </p>
          </div>
          <Button
            variant="primary"
            className="flex items-center gap-2 bg-red-600 hover:bg-red-700 rounded-3xl"
            onClick={handleWhatsAppOrder}
          >
            <RiShoppingCartLine className="w-4 h-4" />
            Order
          </Button>
        </div>

        {/* Reviews */}
        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-3 text-center">
          {product.reviews} customer reviews
        </p>
      </div>
    </div>
  );
};

export default function BatteriesPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <NavigationFragment />

      {/* Hero Section */}
      <section className="relative bg-linear-to-br from-zinc-950 via-red-900 to-zinc-950 text-white py-20 overflow-hidden">
        <div className="absolute inset-0 bg-[url('/media/auth-pattern.png')] opacity-5"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Power Your Drive with Power Jet Batteries
            </h1>
            <p className="text-xl text-red-100 mb-8">
              From standard lead-acid to advanced AGM and lithium-ion, find the
              perfect battery for your vehicle with guaranteed performance and
              reliability.
            </p>
            {/* <div className="flex flex-wrap gap-4">
              <Button
                variant="light"
                className=" px-6 py-3 rounded-2xl text-sm "
              >
                Shop All Batteries
              </Button>
              <Button
                variant="secondary"
                className="text-sm rounded-2xl px-6 py-3 bg-white/10 hover:bg-white/20 text-white border-white/30"
              >
                Battery Finder Tool
              </Button>
            </div> */}
          </div>
        </div>
      </section>

      {/* Specs Highlight */}
      <section className="bg-white dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800 py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 divide-x divide-zinc-200 dark:divide-zinc-800">
            {batterySpecs.map((spec, idx) => (
              <div key={idx} className="flex items-start gap-4">
                <div className="bg-red-100 dark:bg-red-900/30 p-3 rounded-lg">
                  <spec.icon className="w-6 h-6 text-red-600 dark:text-red-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg text-zinc-900 dark:text-white mb-1">
                    {spec.title}
                  </h3>
                  <p className="text-zinc-600 dark:text-zinc-400">
                    {spec.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="bg-zinc-50 dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 py-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center divide-x divide-zinc-200 dark:divide-zinc-800">
            <div>
              <p className="text-3xl font-bold font-unbounded text-red-600 dark:text-red-400">
                3000+
              </p>
              <p className="text-sm text-zinc-600 font-unbounded dark:text-zinc-400">
                Batteries Sold
              </p>
            </div>
            <div>
              <p className="text-3xl font-bold font-unbounded text-red-600 dark:text-red-400">
                98%
              </p>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                Customer Satisfaction
              </p>
            </div>
            <div>
              <p className="text-3xl font-bold text-red-600 dark:text-red-400">
                5-Year
              </p>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                Max Warranty
              </p>
            </div>
            <div>
              <p className="text-3xl font-bold text-red-600 dark:text-red-400">
                24/7
              </p>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                Support
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="bg-zinc-50 dark:bg-zinc-950 py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-zinc-900 dark:text-white">
              Available Batteries{" "}
              <span className="text-zinc-500 dark:text-zinc-400 text-xl">
                ({batteryProducts.length})
              </span>
            </h2>
            <select className="px-4 py-2 border border-zinc-300 text-sm rounded-2xl dark:border-zinc-700 w-max bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white">
              <option>Sort by: Featured</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Capacity: High to Low</option>
              <option>Top Rated</option>
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {batteryProducts.map((product) => (
              <BatteryProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Installation & Support */}
      <section className="bg-white dark:bg-zinc-900 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-zinc-900 dark:text-white mb-4">
              Professional Installation & Support
            </h2>
            <p className="text-lg text-zinc-600 dark:text-zinc-400 mb-8">
              Not sure how to install your new battery? We provide comprehensive
              installation guides and can connect you with certified technicians
              in your area.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 bg-zinc-50 dark:bg-zinc-800 rounded-2xl border border-dashed border-zinc-200 dark:border-zinc-700">
                <h3 className="font-semibold text-lg mb-2 text-zinc-900 dark:text-white">
                  Installation Guides
                </h3>
                <p className="text-zinc-600 dark:text-zinc-400 text-sm">
                  Step-by-step videos and manuals
                </p>
              </div>
              <div className="p-6 bg-zinc-50 dark:bg-zinc-800 rounded-2xl border border-dashed border-zinc-200 dark:border-zinc-700">
                <h3 className="font-semibold text-lg mb-2 text-zinc-900 dark:text-white">
                  Expert Support
                </h3>
                <p className="text-zinc-600 dark:text-zinc-400 text-sm">
                  24/7 technical assistance
                </p>
              </div>
              <div className="p-6 bg-zinc-50 dark:bg-zinc-800 rounded-2xl border border-dashed border-zinc-200 dark:border-zinc-700">
                <h3 className="font-semibold text-lg mb-2 text-zinc-900 dark:text-white">
                  Recycling Program
                </h3>
                <p className="text-zinc-600 dark:text-zinc-400 text-sm">
                  Eco-friendly battery disposal
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-zinc-100 py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Need Help Choosing the Right Battery?
          </h2>
          <p className="text-sm text-gray-500 mb-8 max-w-2xl mx-auto">
            Our battery experts are ready to help you find the perfect match for
            your vehicle&apos;s specifications.
          </p>
          <Button
            onClick={() => {
              window.location.href = "/contact";
            }}
            variant="light"
            className="text-sm rounded-2xl px-8 py-3"
          >
            Contact Battery Experts
          </Button>
        </div>
      </section>

      <FooterFragment />
    </div>
  );
}
