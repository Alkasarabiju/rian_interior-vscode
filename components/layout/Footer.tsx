"use client";

import Image from "next/image";
import { Phone, MessageCircle, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#1F1F1F] text-white pt-20 pb-10">

      <div className="container grid md:grid-cols-4 gap-12">

        <div>
          <Image
            src="/images/logo.png"
            alt="RIAN Interior"
            width={70}
            height={70}
          />

          <h2 className="text-3xl mt-5 font-bold">
            RIAN INTERIOR
          </h2>

          <p className="text-gray-300 mt-4 leading-7">
            Designing Spaces.
            <br />
            Defining Lifestyles.
          </p>
        </div>

        <div>

          <h3 className="text-xl font-semibold mb-5">
            Quick Links
          </h3>

          <ul className="space-y-3 text-gray-300">

            <li><a href="#home">Home</a></li>

            <li><a href="#about">About</a></li>

            <li><a href="#services">Services</a></li>

            <li><a href="#projects">Projects</a></li>

            <li><a href="#contact">Contact</a></li>

          </ul>

        </div>

        <div>

          <h3 className="text-xl font-semibold mb-5">
            Services
          </h3>

          <ul className="space-y-3 text-gray-300">

            <li>Residential Interiors</li>

            <li>Commercial Interiors</li>

            <li>Modular Kitchen</li>

            <li>Wardrobes</li>

            <li>Turnkey Solutions</li>

          </ul>

        </div>

        <div>

          <h3 className="text-xl font-semibold mb-5">
            Contact
          </h3>

          <div className="space-y-4">

            <a
              href="tel:+918137086910"
              className="flex items-center gap-3 hover:text-[#B08A43]"
            >
              <Phone size={20}/>
              +91 81370 86910
            </a>

            <a
              href="https://wa.me/918137086910"
              target="_blank"
              className="flex items-center gap-3 hover:text-[#B08A43]"
            >
              <MessageCircle size={20}/>
              WhatsApp
            </a>

            <a
              href="mailto:rianinterior@gmail.com"
              className="flex items-center gap-3 hover:text-[#B08A43]"
            >
              <Mail size={20}/>
              Email Us
            </a>

          </div>

        </div>

      </div>

      <div className="border-t border-white/10 mt-16 pt-8 text-center text-gray-400">

        © 2026 RIAN INTERIOR.
        All Rights Reserved.

      </div>

    </footer>
  );
}