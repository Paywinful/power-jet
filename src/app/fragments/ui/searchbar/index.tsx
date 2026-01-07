"use client";

import {
  getCategoryColor,
  getCategoryIcon,
  searchContent,
  type SearchableItem,
} from "@/lib/search-registry";
import {
  RiArrowRightSLine,
  RiCloseLine,
  RiSearchLine
} from "@remixicon/react";
import { useRouter } from "next/navigation";
import React, { useCallback, useEffect, useRef, useState } from "react";

const GlobalSearchBar = () => {
  const router = useRouter();
  const [searchValue, setSearchValue] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const [results, setResults] = useState<SearchableItem[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const searchRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Search functionality with debounce
  useEffect(() => {
    if (searchValue.trim().length === 0) {
      setResults([]);
      setSelectedIndex(-1);
      return;
    }

    const timeoutId = setTimeout(() => {
      const searchResults = searchContent(searchValue);
      setResults(searchResults);
      setSelectedIndex(-1);
    }, 150);

    return () => clearTimeout(timeoutId);
  }, [searchValue]);

  // Handle click outside to close
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        searchRef.current &&
        !searchRef.current.contains(event.target as Node)
      ) {
        setIsFocused(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isFocused) return;

      switch (e.key) {
        case "ArrowDown":
          e.preventDefault();
          setSelectedIndex((prev) =>
            prev < results.length - 1 ? prev + 1 : prev
          );
          break;
        case "ArrowUp":
          e.preventDefault();
          setSelectedIndex((prev) => (prev > 0 ? prev - 1 : -1));
          break;
        case "Enter":
          e.preventDefault();
          if (selectedIndex >= 0 && results[selectedIndex]) {
            handleNavigate(results[selectedIndex]);
          }
          break;
        case "Escape":
          e.preventDefault();
          setIsFocused(false);
          inputRef.current?.blur();
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isFocused, selectedIndex, results]);

  // "/" shortcut to focus search
  useEffect(() => {
    const handleSlashKey = (e: KeyboardEvent) => {
      if (e.key === "/" && !isFocused) {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleSlashKey);
    return () => window.removeEventListener("keydown", handleSlashKey);
  }, [isFocused]);

  const handleClear = useCallback(() => {
    setSearchValue("");
    setResults([]);
    setSelectedIndex(-1);
    inputRef.current?.focus();
  }, []);

  const handleNavigate = useCallback(
    (item: SearchableItem) => {
      router.push(item.route);
      setSearchValue("");
      setResults([]);
      setIsFocused(false);
      inputRef.current?.blur();
    },
    [router]
  );

  const handleFocus = useCallback(() => {
    setIsFocused(true);
  }, []);

  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setSearchValue(e.target.value);
    },
    []
  );

  const getCategoryLabel = (category: SearchableItem["category"]) => {
    const labels = {
      page: "Page",
      section: "Section",
      product: "Product",
      category: "Category",
    };
    return labels[category];
  };

  const showResults = isFocused && (searchValue.length > 0 || results.length > 0);

  return (
    <div ref={searchRef} className="relative w-full">
      <div
        className={`relative flex items-center transition-all duration-200 ${
          isFocused ? "scale-[1.01]" : ""
        }`}
      >
        {/* Search Icon */}
        <div className="absolute left-3 pointer-events-none z-10">
          <RiSearchLine
            size={18}
            className={`transition-colors duration-200 ${
              isFocused
                ? "text-red-600 dark:text-red-500"
                : "text-zinc-400 dark:text-zinc-500"
            }`}
          />
        </div>

        {/* Input Field */}
        <input
          ref={inputRef}
          type="text"
          placeholder="Search batteries, pages, sections..."
          value={searchValue}
          onChange={handleInputChange}
          onFocus={handleFocus}
          className={`w-full pl-10 pr-20 py-2.5 rounded-xl border font-medium text-sm transition-all duration-200 outline-none ${
            isFocused
              ? "border-red-500 dark:border-red-600 bg-white dark:bg-zinc-900 shadow-lg shadow-red-500/10 ring-1 ring-red-500/20 dark:ring-red-600/20"
              : "border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800/50 hover:border-zinc-300 dark:hover:border-zinc-600"
          } text-zinc-900 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500`}
          aria-label="Global search"
          aria-autocomplete="list"
          aria-controls="search-results"
          aria-expanded={showResults}
        />

        {/* Keyboard Shortcut Hint */}
        {!isFocused && !searchValue && (
          <div className="absolute right-3 flex items-center gap-1 px-2 py-1 bg-zinc-100 dark:bg-zinc-800 rounded border border-zinc-200 dark:border-zinc-700">
            <span className="text-xs text-zinc-500 dark:text-zinc-400">/</span>
          </div>
        )}

        {/* Clear Button */}
        {searchValue && (
          <button
            onClick={handleClear}
            className="absolute right-3 p-1.5 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors z-10"
            aria-label="Clear search"
          >
            <RiCloseLine size={16} className="text-zinc-500 dark:text-zinc-400" />
          </button>
        )}
      </div>

      {/* Search Results Dropdown */}
      {showResults && (
        <div
          id="search-results"
          className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-zinc-900 rounded-xl shadow-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden z-50 max-h-[500px] overflow-y-auto"
          role="listbox"
        >
          {results.length > 0 ? (
            <>
              {/* Results Header */}
              <div className="px-4 py-2 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-800/50">
                <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                  {results.length} {results.length === 1 ? "result" : "results"} found
                </p>
              </div>

              {/* Results List */}
              <div className="py-1">
                {results.map((item, index) => (
                  <button
                    key={item.id}
                    onClick={() => handleNavigate(item)}
                    className={`w-full px-4 py-3 flex items-start gap-3 transition-colors text-left group ${
                      index === selectedIndex
                        ? "bg-red-50 dark:bg-red-900/20"
                        : "hover:bg-zinc-50 dark:hover:bg-zinc-800/50"
                    }`}
                    role="option"
                    aria-selected={index === selectedIndex}
                  >
                    {/* Icon */}
                    <div className="flex-shrink-0 mt-0.5">
                      <span className="text-lg">{getCategoryIcon(item.category)}</span>
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-medium text-sm text-zinc-900 dark:text-white truncate">
                          {item.title}
                        </h4>
                        <span
                          className={`flex-shrink-0 px-2 py-0.5 text-xs font-medium rounded ${getCategoryColor(
                            item.category
                          )}`}
                        >
                          {getCategoryLabel(item.category)}
                        </span>
                      </div>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400 line-clamp-1">
                        {item.description}
                      </p>
                      <p className="text-xs text-zinc-400 dark:text-zinc-500 mt-1">
                        {item.route}
                      </p>
                    </div>

                    {/* Arrow Icon */}
                    <div className="flex-shrink-0 ml-2">
                      <RiArrowRightSLine
                        size={18}
                          className={`text-zinc-400 dark:text-zinc-500 transition-transform ${
                            index === selectedIndex
                              ? "translate-x-1 text-red-600 dark:text-red-500"
                              : "group-hover:translate-x-1"
                          }`}
                        />
                    </div>
                  </button>
                ))}
              </div>

              {/* Footer Tips */}
              <div className="px-4 py-2 border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-800/50">
                <div className="flex items-center gap-4 text-xs text-zinc-500 dark:text-zinc-400">
                  <span className="flex items-center gap-1">
                    <kbd className="px-1.5 py-0.5 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded text-xs">
                      ↑↓
                    </kbd>
                    Navigate
                  </span>
                  <span className="flex items-center gap-1">
                    <kbd className="px-1.5 py-0.5 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded text-xs">
                      ↵
                    </kbd>
                    Select
                  </span>
                  <span className="flex items-center gap-1">
                    <kbd className="px-1.5 py-0.5 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded text-xs">
                      Esc
                    </kbd>
                    Close
                  </span>
                </div>
              </div>
            </>
          ) : searchValue.length > 0 ? (
            <div className="px-4 py-8 text-center">
              <div className="mb-3">
                <RiSearchLine
                  size={40}
                  className="mx-auto text-zinc-300 dark:text-zinc-700"
                />
              </div>
              <p className="text-sm font-medium text-zinc-900 dark:text-white mb-1">
                No results found
              </p>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Try searching for products, categories, or pages
              </p>
            </div>
          ) : (
            <div className="px-4 py-8 text-center">
              <p className="text-sm text-zinc-500 dark:text-zinc-400">
                Start typing to search...
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default GlobalSearchBar;
