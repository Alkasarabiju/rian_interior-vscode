"use client";

import Image from "next/image";
import { Phone, MessageCircle } from "lucide-react";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center pt-28 overflow-hidden bg-[#F6F0E8]">
      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">

        {/* Left Side */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <p className="uppercase tracking-[8px] text-[#B08A43] mb-6">
            Luxury Interior Design
          </p>

          <h1 className="text-6xl lg:text-7xl font-black leading-tight text-[#1F1F1F]">
            Designing
            <br />
            Beautiful
            <br />
            Spaces.
          </h1>

          <p className="text-lg lg:text-xl mt-8 text-gray-600 leading-9 max-w-xl">
            Crafting elegant interiors that reflect your lifestyle with
            premium design, functionality, and timeless aesthetics.
          </p>

          <div className="flex flex-wrap gap-5 mt-10">
            <a
              href="tel:+918137086910"
              className="flex items-center gap-3 bg-[#B08A43] text-white px-8 py-4 rounded-full hover:bg-[#967236] transition duration-300 shadow-lg"
            >
              <Phone size={20} />
              Call Now
            </a>

            <a
              href="https://wa.me/918137086910"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 border-2 border-[#B08A43] text-[#B08A43] px-8 py-4 rounded-full hover:bg-[#B08A43] hover:text-white transition duration-300"
            >
              <MessageCircle size={20} />
              WhatsApp
            </a>
          </div>
        </motion.div>

        {/* Right Side */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="flex justify-center"
        >
          <Image
            src="/images/riyatiju.png"
            alt="Riya Tiju"
            width={650}
            height={850}
            priority
            className="object-contain w-full max-w-[650px] drop-shadow-2xl"
          />
        </motion.div>

      </div>
    </section>
  );
}
