"use client";

import { useEffect, useState } from "react";

export default function Loader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1800);

    return () => clearTimeout(timer);
  }, []);

  if (!loading) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#F8F5EF]">
      <h1 className="font-heading text-7xl text-[#B08A43] tracking-[8px] animate-pulse">
        RIAN
      </h1>

      <p className="mt-2 text-xl tracking-[6px] text-[#1F1F1F]">
        INTERIOR
      </p>

      <div className="mt-10 h-1 w-56 overflow-hidden rounded-full bg-gray-200">
        <div className="h-full w-full animate-[loading_1.8s_linear_forwards] bg-[#B08A43]" />
      </div>
    </div>
  );
}