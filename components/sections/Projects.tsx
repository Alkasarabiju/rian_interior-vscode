"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const projects = [
  {
    title: "Luxury Living Room",
    category: "Residential",
    image: "/images/livingarea.jpeg",
  },
  {
    title: "Modern Kitchen",
    category: "Kitchen",
    image: "/images/kitchen.jpeg",
  },
  {
    title: "Elegant Bedroom",
    category: "Bedroom",
    image: "/images/bedroom.jpeg",
  },
  {
    title: "Dining Space",
    category: "Dining",
    image: "/images/dining.jpeg",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-32 bg-[#f8f4ee]">

      <div className="container">

        <motion.div
          initial={{opacity:0,y:40}}
          whileInView={{opacity:1,y:0}}
          viewport={{once:true}}
          transition={{duration:.8}}
          className="text-center mb-20"
        >

          <p className="uppercase tracking-[8px] text-[#B08A43]">
            Portfolio
          </p>

          <h2 className="text-6xl font-semibold mt-4">
            Our Recent Projects
          </h2>

          <p className="mt-6 text-gray-600 text-lg max-w-2xl mx-auto">
            Every project is designed with elegance, functionality and
            timeless luxury.
          </p>

        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10">

          {projects.map((project,index)=>(

            <motion.div

              key={index}

              initial={{opacity:0,y:80}}

              whileInView={{opacity:1,y:0}}

              viewport={{once:true}}

              transition={{
                duration:.8,
                delay:index*.15
              }}

              className="group relative overflow-hidden rounded-[32px]"

            >

              <Image
                src={project.image}
                alt={project.title}
                width={900}
                height={700}
                className="w-full h-[520px] object-cover transition duration-700 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent"/>

              <div className="absolute bottom-0 left-0 p-10">

                <span className="bg-[#B08A43] text-white px-5 py-2 rounded-full text-sm">
                  {project.category}
                </span>

                <h3 className="text-white text-4xl mt-5">
                  {project.title}
                </h3>

              </div>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
}