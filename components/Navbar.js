// components/Navbar.js
"use client";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white/90 backdrop-blur-md shadow-sm">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-orange-500 flex items-center justify-center text-white font-bold">
            F
          </div>
          <span className="font-bold text-lg text-orange-600"><a href="#hero">food landing page</a></span>
        </div>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-8 text-gray-700 font-medium">
          <li><a href="#features" className="hover:text-orange-500">Features</a></li>
          <li><a href="#about" className="hover:text-orange-500">About</a></li>
          <li><a href="#menu" className="hover:text-orange-500">Menu</a></li>
          <li><a href="#testimonials" className="hover:text-orange-500">Reviews</a></li>
          <li><a href="#contact" className="hover:text-orange-500">Contact</a></li>
        </ul>

        {/* CTA & Mobile Btn */}
        <div className="flex items-center gap-4">
          <button className="hidden md:inline-block bg-orange-500 text-white px-4 py-2 rounded-full shadow">
            <a href="#menu">Order Now</a>
          </button>

          {/* Mobile menu toggle */}
          <button
            className="md:hidden p-2 rounded-md text-gray-700"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M6 18L18 6M6 6l12 12" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            ) : (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M4 6h16M4 12h16M4 18h16" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {open && (
        <div className="md:hidden bg-white shadow-inner border-t">
          <ul className="flex flex-col px-6 py-4 gap-3 text-gray-700">
            <li><a href="#features" onClick={() => setOpen(false)}>Features</a></li>
            <li><a href="#about" onClick={() => setOpen(false)}>About</a></li>
            <li><a href="#menu" onClick={() => setOpen(false)}>Menu</a></li>
            <li><a href="#testimonials" onClick={() => setOpen(false)}>Reviews</a></li>
            <li><a href="#contact" onClick={() => setOpen(false)}>Contact</a></li>
            <li><button className="mt-2 bg-orange-500 text-white px-4 py-2 rounded-full">Order Now</button></li>
          </ul>
        </div>
      )}
    </nav>
  );
}
