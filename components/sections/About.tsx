"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="py-24 bg-[#F9F5EF]"
    >
      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">

        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: .8 }}
          viewport={{ once: true }}
        >
          <Image
  src="/images/livingarea.jpeg"
  alt="Luxury Living Room"
  width={700}
  height={700}
  className="rounded-3xl shadow-2xl object-cover h-[650px] w-full"
/>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: .8 }}
          viewport={{ once: true }}
        >
          <p className="uppercase tracking-[6px] text-[#B08A43] mb-4">
            About Us
          </p>

          <h2 className="text-5xl font-bold mb-8">
            Designing Homes That
            <br />
            Reflect Your Lifestyle
          </h2>

          <p className="text-gray-600 leading-8 mb-8">
            At RIAN Interior, we believe every space should tell a story.
            Our goal is to blend aesthetics, comfort and functionality
            to create interiors that truly feel like home.
          </p>

          <div className="grid grid-cols-2 gap-6">

            <div className="bg-white rounded-2xl p-6 shadow">
              <h3 className="text-4xl font-bold text-[#B08A43]">120+</h3>
              <p>Completed Projects</p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow">
              <h3 className="text-4xl font-bold text-[#B08A43]">5+</h3>
              <p>Years Experience</p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow">
              <h3 className="text-4xl font-bold text-[#B08A43]">98%</h3>
              <p>Happy Clients</p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow">
              <h3 className="text-4xl font-bold text-[#B08A43]">24/7</h3>
              <p>Customer Support</p>
            </div>

          </div>

        </motion.div>

      </div>
    </section>
  );
}