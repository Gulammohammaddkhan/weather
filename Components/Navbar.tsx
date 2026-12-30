"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { IoSearchOutline, IoMenuOutline, IoCloseOutline } from "react-icons/io5";

function Navbar() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Close mobile menu whenever route/pathname changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Places", href: "/places" },
    { name: "Articles", href: "/articles" },
    { name: "About", href: "/about" },
  ];

  const isSearchActive = pathname.startsWith("/search");

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-200/80 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[80px] flex justify-between items-center">
        {/* Brand Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 group select-none transition-transform active:scale-95"
        >
          <img
            src="/Image/Logo.png"
            alt="Mumbai Explorer Logo"
            className="w-12 sm:w-14 h-auto object-contain transition-transform group-hover:scale-105"
          />
          <h2 className="flex items-baseline">
            <span className="text-blue-700 font-extrabold text-2xl sm:text-3xl tracking-tight">
              Mumbai
            </span>
            <span className="text-gray-900 font-bold text-xl sm:text-2xl pl-1">
              Explorer
            </span>
          </h2>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2">
          {navLinks.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.name}
                href={item.href}
                className={`px-3.5 py-2 rounded-xl text-sm lg:text-base font-medium transition-all ${
                  isActive
                    ? "bg-blue-50 text-blue-700 font-semibold shadow-2xs"
                    : "text-gray-600 hover:text-blue-700 hover:bg-gray-50"
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Search Button */}
        <div className="hidden md:flex items-center">
          <Link
            href="/search"
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all shadow-xs cursor-pointer active:scale-95 ${
              isSearchActive
                ? "bg-blue-800 text-white ring-2 ring-blue-400 ring-offset-2"
                : "bg-blue-600 hover:bg-blue-700 text-white hover:shadow-md"
            }`}
          >
            <span>Search</span>
            <IoSearchOutline className="text-lg" />
          </Link>
        </div>

        {/* Mobile Hamburger Menu Button */}
        <button
          type="button"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden p-2.5 rounded-xl text-gray-700 hover:text-blue-700 hover:bg-gray-100 transition-colors focus:outline-none"
          aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMobileMenuOpen}
        >
          {isMobileMenuOpen ? (
            <IoCloseOutline className="text-2xl" />
          ) : (
            <IoMenuOutline className="text-2xl" />
          )}
        </button>
      </div>

      {/* Mobile Drawer / Dropdown Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-gray-200 px-4 pt-2 pb-5 space-y-2 shadow-lg animate-in fade-in slide-in-from-top-2 duration-150">
          <nav className="flex flex-col space-y-1">
            {navLinks.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`px-4 py-2.5 rounded-xl text-base font-medium transition-colors ${
                    isActive
                      ? "bg-blue-50 text-blue-700 font-semibold"
                      : "text-gray-700 hover:bg-gray-50 hover:text-blue-700"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </nav>

          {/* Mobile Search Button */}
          <div className="pt-2 border-t border-gray-100">
            <Link
              href="/search"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 rounded-xl shadow-xs transition-colors"
            >
              <IoSearchOutline className="text-lg" />
              <span>Search Places & Weather</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
