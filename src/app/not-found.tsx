import GlobalSearchBar from "@/app/fragments/ui/searchbar";
import Link from "next/link";

const NotFound = () => {
  return (
    <div className="min-h-screen w-full bg-linear-to-b from-white to-gray-50">
      {/* Hero Section */}
      <div className="w-full flex items-center justify-center px-4 pt-16 pb-12 md:pt-24 md:pb-16">
        <div className="max-w-2xl w-full text-center space-y-8">
          {/* Error Code */}
          <div className="relative">
            <h1 className="text-[150px] md:text-[200px] font-bold font-unbounded text-gray-100 leading-none select-none">
              404
            </h1>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-red-600/10 flex items-center justify-center">
                <svg
                  className="w-12 h-12 md:w-16 md:h-16 text-red-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* Global Search */}
          <div className="w-full px-4 py-12 md:py-16 bg-white/50">
            <div className="max-w-3xl mx-auto text-center space-y-6">
              <h3 className="text-2xl md:text-3xl font-bold font-unbounded text-gray-900">
                We&apos;ve all been here before
              </h3>
              <p className="text-gray-600 mb-6">
                Can&apos;t find what you&apos;re looking for? Try searching our
                catalog
              </p>
              <GlobalSearchBar />
            </div>
          </div>

          {/* Popular Links */}
          <div className="pt-8 border-t border-gray-200">
            <p className="text-sm font-medium text-gray-500 mb-4">
              Popular Links
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link
                href="/batteries"
                className="px-4 py-2 text-sm text-gray-700 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors"
              >
                Batteries
              </Link>
              <Link
                href="/contact"
                className="px-4 py-2 text-sm text-gray-700 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
