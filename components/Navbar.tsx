"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);
  
  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about-us" },
    { 
      name: "Our Ventures", 
      href: "#",
      dropdown: [
        { name: "Business Process Outsourcing", href: "/outsorcery" },
        { name: "Real Estate", href: "/real-estate" },
        { name: "Garments", href: "/garments" },
      ]
    },
    { name: "Contact Us", href: "/contactus" },
  ];

  return (
    <header 
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? "bg-black/95 backdrop-blur-md shadow-lg py-2 border-b border-white/10" : "bg-black py-4 border-b border-white/5"
      }`}
    >
      <nav className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl font-bold tracking-tight text-white">
              Singex<span className="text-red-600">Global</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <ul className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.name} className="relative group">
                {link.dropdown ? (
                  <div 
                    className="flex items-center gap-1 cursor-pointer py-2 text-sm font-medium text-zinc-300 hover:text-white transition-colors"
                    onMouseEnter={() => setActiveDropdown(link.name)}
                    onMouseLeave={() => setActiveDropdown(null)}
                  >
                    {link.name}
                    <svg className={`w-4 h-4 transition-transform duration-200 ${activeDropdown === link.name ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                    </svg>
                    
                    {/* Dropdown Menu */}
                    <ul className={`absolute left-0 top-full mt-0 w-64 bg-zinc-900 border border-zinc-800 rounded-xl shadow-2xl py-2 transform origin-top transition-all duration-200 ${
                      activeDropdown === link.name ? 'opacity-100 scale-y-100 visible' : 'opacity-0 scale-y-95 invisible'
                    }`}>
                      {link.dropdown.map((subItem) => (
                        <li key={subItem.name}>
                          <Link 
                            href={subItem.href}
                            className="block px-6 py-3 text-sm text-zinc-400 hover:bg-zinc-800 hover:text-white transition-colors"
                          >
                            {subItem.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : (
                  <Link 
                    href={link.href}
                    className="py-2 text-sm font-medium text-zinc-300 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                )}
              </li>
            ))}
          </ul>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-6">
            <a href="tel:+1555-555-5556" className="flex items-center gap-2 text-sm font-medium text-zinc-400 hover:text-white transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              +1 555-555-5556
            </a>
            <Link href="/web/login" className="text-sm font-semibold text-zinc-300 hover:text-white transition-colors">
              Sign in
            </Link>
            <Link 
              href="/investment" 
              className="px-6 py-2.5 bg-red-700 text-white text-sm font-bold rounded-full hover:bg-red-600 transition-all shadow-lg hover:shadow-red-900/40 active:scale-95"
            >
              Invest With Us
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="lg:hidden p-2 text-white focus:outline-none"
            onClick={toggleMobileMenu}
            aria-label="Toggle navigation"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 bg-black z-40 transition-transform duration-300 lg:hidden ${
        isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
      }`}>
        <div className="flex flex-col h-full pt-20 px-6 overflow-y-auto">
          <ul className="flex flex-col gap-6">
            {navLinks.map((link) => (
              <li key={link.name}>
                {link.dropdown ? (
                  <div className="flex flex-col gap-4">
                    <span className="text-xl font-semibold text-white">{link.name}</span>
                    <ul className="flex flex-col gap-3 pl-4 border-l border-zinc-800">
                      {link.dropdown.map((subItem) => (
                        <li key={subItem.name}>
                          <Link 
                            href={subItem.href}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="text-lg text-zinc-400 hover:text-white"
                          >
                            {subItem.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : (
                  <Link 
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-xl font-semibold text-white"
                  >
                    {link.name}
                  </Link>
                )}
              </li>
            ))}
          </ul>

          <div className="mt-auto mb-12 pt-8 flex flex-col gap-4">
            <a href="tel:+1555-555-5556" className="flex items-center gap-2 text-lg font-medium text-zinc-400 hover:text-white">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              +1 555-555-5556
            </a>
            <Link 
              href="/web/login" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="w-full py-4 text-center text-lg font-bold text-white border border-zinc-800 rounded-2xl hover:bg-zinc-900"
            >
              Sign in
            </Link>
            <Link 
              href="/investment" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="w-full py-4 text-center text-lg font-bold text-white bg-red-700 rounded-2xl shadow-lg hover:bg-red-600"
            >
              Invest With Us
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;

