"use client";

import { MessageCircle, ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

export default function FloatingButtons() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowTop(window.scrollY > 500);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* WhatsApp */}

      <a
        href="https://wa.me/918137086910"
        target="_blank"
        className="fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full bg-green-500 text-white flex items-center justify-center shadow-xl hover:scale-110 transition"
      >
        <MessageCircle size={32} />
      </a>

      {/* Scroll Top */}

      {showTop && (
        <button
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: "smooth",
            })
          }
          className="fixed bottom-28 right-6 z-50 w-14 h-14 rounded-full bg-[#B08A43] text-white shadow-xl hover:scale-110 transition"
        >
          <ArrowUp className="mx-auto" />
        </button>
      )}
    </>
  );
}