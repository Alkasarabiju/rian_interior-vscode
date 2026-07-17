"use client";

import { motion } from "framer-motion";
import {
  Home,
  Building2,
  ChefHat,
  Sofa,
  PencilRuler,
  LampDesk,
} from "lucide-react";

const services = [
  {
    title: "Residential Interiors",
    icon: Home,
    description:
      "Elegant homes designed with comfort, luxury and functionality."
  },
  {
    title: "Commercial Interiors",
    icon: Building2,
    description:
      "Modern office and commercial spaces that inspire productivity."
  },
  {
    title: "Modular Kitchen",
    icon: ChefHat,
    description:
      "Beautiful kitchens with smart storage and premium finishes."
  },
  {
    title: "Custom Furniture",
    icon: Sofa,
    description:
      "Furniture crafted to perfectly suit your lifestyle."
  },
  {
    title: "Space Planning",
    icon: PencilRuler,
    description:
      "Making every square foot beautiful and functional."
  },
  {
    title: "Lighting Design",
    icon: LampDesk,
    description:
      "Lighting that transforms the mood of every room."
  },
];

export default function Services() {
  return (
    <section className="py-28 bg-[#F6F0E8]" id="services">
      <div className="container">

        <div className="text-center">

          <p className="uppercase tracking-[6px] text-[#B08A43] font-semibold">
            Our Services
          </p>

          <h2 className="text-5xl font-bold mt-5">
            Designing Every Corner
            <br />
            With Passion.
          </h2>

        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8 mt-20">

          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={index}
                whileHover={{
                  y: -10,
                  scale: 1.03,
                }}
                className="bg-white rounded-[30px] p-10 shadow-lg transition"
              >

                <div className="w-16 h-16 rounded-full bg-[#B08A43]/10 flex items-center justify-center mb-8">

                  <Icon
                    size={30}
                    className="text-[#B08A43]"
                  />

                </div>

                <h3 className="text-2xl font-bold mb-4">
                  {service.title}
                </h3>

                <p className="text-gray-600 leading-8">
                  {service.description}
                </p>

              </motion.div>
            );
          })}

        </div>

      </div>
    </section>
  );
}