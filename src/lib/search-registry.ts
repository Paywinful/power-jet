/**
 * Search Registry for Global Search
 * Contains all searchable content with routes and metadata
 */

export interface SearchableItem {
  id: string;
  title: string;
  description: string;
  keywords: string[];
  category: "page" | "section" | "product" | "category";
  route: string;
  icon?: string;
}

export const searchRegistry: SearchableItem[] = [
  // Pages
  {
    id: "home",
    title: "Home",
    description: "Main landing page for Power Jet car batteries",
    keywords: ["home", "landing", "main", "start", "batteries"],
    category: "page",
    route: "/",
  },
  {
    id: "batteries",
    title: "Batteries",
    description: "Power your drive with premium batteries",
    keywords: [
      "batteries",
      "power",
      "agm",
      "lead-acid",
      "lithium-ion",
      "car battery",
      "battery",
    ],
    category: "page",
    route: "/batteries",
  },
  {
    id: "contact",
    title: "Contact Us",
    description: "Get in touch with our team",
    keywords: ["contact", "support", "help", "assistance", "reach us"],
    category: "page",
    route: "/contact",
  },

  // Home Page Sections
  {
    id: "hero",
    title: "Power Jet Car Batteries",
    description: "Featured hero section highlighting Power Jet batteries",
    keywords: ["hero", "featured", "main", "banner", "car batteries"],
    category: "section",
    route: "/#hero",
  },
  {
    id: "perks",
    title: "Why Choose Us",
    description: "Our key benefits and perks",
    keywords: [
      "perks",
      "benefits",
      "why choose",
      "advantages",
      "quality",
      "warranty",
    ],
    category: "section",
    route: "/#perks",
  },
  {
    id: "about",
    title: "About Power Jet",
    description: "Learn about Power Jet batteries and what makes them durable",
    keywords: ["about", "power jet", "batteries", "durable", "brand"],
    category: "section",
    route: "/#about",
  },
  {
    id: "testimonials",
    title: "Customer Testimonials",
    description: "What our customers say about us",
    keywords: [
      "testimonials",
      "reviews",
      "feedback",
      "customers",
      "ratings",
      "experiences",
    ],
    category: "section",
    route: "/#testimonials",
  },
  {
    id: "faqs",
    title: "Frequently Asked Questions",
    description: "Common questions and answers",
    keywords: ["faq", "questions", "answers", "help", "support", "common"],
    category: "section",
    route: "/#faqs",
  },

  // Product Categories
  {
    id: "cat-batteries",
    title: "Battery Category",
    description: "All types of car batteries",
    keywords: [
      "agm battery",
      "lead-acid",
      "lithium-ion",
      "motorcycle battery",
      "heavy-duty battery",
    ],
    category: "category",
    route: "/batteries",
  },

  // Common Search Terms
  {
    id: "search-warranty",
    title: "Warranty Information",
    description: "Product warranty and protection details",
    keywords: ["warranty", "guarantee", "protection", "coverage"],
    category: "section",
    route: "/#faqs",
  },
  {
    id: "search-shipping",
    title: "Shipping & Delivery",
    description: "Shipping options and delivery information",
    keywords: ["shipping", "delivery", "fast delivery", "logistics"],
    category: "section",
    route: "/contact",
  },
  {
    id: "search-whatsapp",
    title: "WhatsApp Order",
    description: "Order via WhatsApp for instant support",
    keywords: ["whatsapp", "order", "chat", "instant", "message"],
    category: "section",
    route: "/contact",
  },
];

/**
 * Search function with fuzzy matching
 */
export function searchContent(query: string): SearchableItem[] {
  if (!query || query.trim().length === 0) {
    return [];
  }

  const normalizedQuery = query.toLowerCase().trim();
  const queryWords = normalizedQuery.split(/\s+/);

  const results = searchRegistry
    .map((item) => {
      let score = 0;

      // Exact title match (highest priority)
      if (item.title.toLowerCase() === normalizedQuery) {
        score += 100;
      }

      // Title contains query
      if (item.title.toLowerCase().includes(normalizedQuery)) {
        score += 50;
      }

      // Title starts with query
      if (item.title.toLowerCase().startsWith(normalizedQuery)) {
        score += 40;
      }

      // Description match
      if (item.description.toLowerCase().includes(normalizedQuery)) {
        score += 30;
      }

      // Keyword matches
      item.keywords.forEach((keyword) => {
        if (keyword.toLowerCase() === normalizedQuery) {
          score += 45;
        } else if (keyword.toLowerCase().includes(normalizedQuery)) {
          score += 25;
        }
      });

      // Multi-word query matching
      queryWords.forEach((word) => {
        if (item.title.toLowerCase().includes(word)) {
          score += 10;
        }
        if (item.description.toLowerCase().includes(word)) {
          score += 5;
        }
        item.keywords.forEach((keyword) => {
          if (keyword.toLowerCase().includes(word)) {
            score += 8;
          }
        });
      });

      return { ...item, score };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 8); // Limit to top 8 results

  return results;
}

/**
 * Get category icon based on category type
 */
export function getCategoryIcon(category: SearchableItem["category"]): string {
  const icons = {
    page: "📄",
    section: "📌",
    product: "🛒",
    category: "📁",
  };
  return icons[category] || "🔍";
}

/**
 * Get category badge color
 */
export function getCategoryColor(category: SearchableItem["category"]): string {
  const colors = {
    page: "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300",
    section:
      "bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300",
    product:
      "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300",
    category:
      "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300",
  };
  return colors[category] || "bg-gray-100 text-gray-700";
}
