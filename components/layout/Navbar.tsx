"use client";

import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-xl border-b border-[#e6dccb]">
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

        {/* Logo */}

        <div className="flex items-center gap-3">

          <Image
            src="/images/logo.png"
            alt="RIAN Interior"
            width={55}
            height={55}
          />

          <div>
            <h1 className="font-heading text-2xl font-bold text-[#1F1F1F]">
              RIAN INTERIOR
            </h1>

            <p className="text-xs text-[#B08A43]">
              Designing Spaces. Defining Lifestyles.
            </p>
          </div>

        </div>

        {/* Desktop */}

        <ul className="hidden lg:flex gap-10 font-medium">

          {links.map((link) => (

            <li key={link.name}>

              <a
                href={link.href}
                className="hover:text-[#B08A43] transition"
              >
                {link.name}
              </a>

            </li>

          ))}

        </ul>

        <a
          href="#contact"
          className="hidden lg:block bg-[#B08A43] text-white px-6 py-3 rounded-full hover:scale-105 transition"
        >
          Free Consultation
        </a>

        {/* Mobile Button */}

        <button
          className="lg:hidden"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={32} /> : <Menu size={32} />}
        </button>

      </nav>

      {/* Mobile Menu */}

      {open && (

        <div className="lg:hidden bg-white border-t">

          <div className="flex flex-col py-5">

            {links.map((link) => (

              <a
                key={link.name}
                href={link.href}
                onClick={() => setOpen(false)}
                className="px-6 py-4 hover:bg-[#F6F0E8]"
              >
                {link.name}
              </a>

            ))}

            <a
              href="#contact"
              className="mx-6 mt-3 bg-[#B08A43] text-white text-center py-3 rounded-full"
            >
              Free Consultation
            </a>

          </div>

        </div>

      )}

    </header>
  );
}

