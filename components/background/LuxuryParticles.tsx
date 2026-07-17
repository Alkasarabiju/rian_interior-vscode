"use client";

import Particles from "react-tsparticles";
import { loadSlim } from "tsparticles-slim";

export default function LuxuryParticles() {
  return (
    <Particles
      id="particles"
      init={loadSlim}
      options={{
        fullScreen: false,

        particles: {
          number: {
            value: 35,
          },

          color: {
            value: "#B08A43",
          },

          links: {
            enable: false,
          },

          move: {
            enable: true,
            speed: 1,
          },

          opacity: {
            value: 0.3,
          },

          size: {
            value: 3,
          },
        },
      }}
      className="absolute inset-0"
    />
  );
}