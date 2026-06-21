"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Phone } from "lucide-react";

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "#about" },
    { name: "Products", href: "#products" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-slate-200 shadow-sm">
      <div className="container mx-auto px-4 lg:px-8 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="flex flex-col">
            <span className="font-bold text-xl text-slate-900 tracking-tight leading-tight">
              RUTURAJ UNIFORM
            </span>
            <span className="text-xs text-slate-500 uppercase tracking-widest font-medium">
              Manufacturing
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-slate-700 hover:text-primary transition-colors"
            >
              {link.name}
            </Link>
          ))}
          <a
            href="tel:+919130965715"
            className="flex items-center gap-2 bg-primary hover:bg-primary-dark text-white px-5 py-2.5 rounded-sm text-sm font-medium transition-colors"
          >
            <Phone size={16} />
            +91 9130965715
          </a>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-slate-900 p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 shadow-md absolute w-full">
          <div className="flex flex-col px-4 pt-2 pb-6 gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-base font-medium text-slate-700 hover:text-primary py-2 border-b border-slate-100"
              >
                {link.name}
              </Link>
            ))}
            <a
              href="tel:+919130965715"
              className="flex items-center justify-center gap-2 bg-primary text-white px-5 py-3 mt-2 rounded-sm text-base font-medium"
            >
              <Phone size={18} />
              Call +91 9130965715
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
