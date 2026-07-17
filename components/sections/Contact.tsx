"use client";

import { Phone, MessageCircle, Mail, MapPin } from "lucide-react";

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-24 bg-gradient-to-b from-[#f7f4ef] to-white"
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <p className="uppercase tracking-[6px] text-[#B08A43]">
            Contact Us
          </p>

          <h2 className="text-5xl font-bold mt-3">
            Let's Design Your Dream Space
          </h2>

          <p className="text-gray-600 mt-5 max-w-2xl mx-auto">
            Ready to transform your home or office?
            Get in touch for a free consultation.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">

          {/* Left */}

          <div className="space-y-8">

            <div className="flex items-center gap-5">
              <Phone className="text-[#B08A43]" size={32} />

              <div>
                <h3 className="font-semibold">Call Us</h3>
                <p>+91 81370 86910</p>
              </div>
            </div>

            <div className="flex items-center gap-5">
              <MessageCircle className="text-[#B08A43]" size={32} />

              <div>
                <h3 className="font-semibold">WhatsApp</h3>
                <p>Quick Response Guaranteed</p>
              </div>
            </div>

            <div className="flex items-center gap-5">
              <Mail className="text-[#B08A43]" size={32} />

              <div>
                <h3 className="font-semibold">Email</h3>
                <p>rianinterior@gmail.com</p>
              </div>
            </div>

            <div className="flex items-center gap-5">
              <MapPin className="text-[#B08A43]" size={32} />

              <div>
                <h3 className="font-semibold">Location</h3>
                <p>Kerala, India</p>
              </div>
            </div>

          </div>

          {/* Right */}

          <div className="bg-white rounded-3xl shadow-xl p-10">

            <form className="space-y-5">

              <input
                type="text"
                placeholder="Your Name"
                className="w-full border rounded-xl p-4 outline-none focus:border-[#B08A43]"
              />

              <input
                type="email"
                placeholder="Email"
                className="w-full border rounded-xl p-4 outline-none focus:border-[#B08A43]"
              />

              <input
                type="tel"
                placeholder="Phone"
                className="w-full border rounded-xl p-4 outline-none focus:border-[#B08A43]"
              />

              <textarea
                rows={5}
                placeholder="Tell us about your project..."
                className="w-full border rounded-xl p-4 outline-none focus:border-[#B08A43]"
              />

              <button
                className="w-full bg-[#B08A43] text-white py-4 rounded-xl hover:bg-[#8d6c34] transition"
              >
                Send Inquiry
              </button>

            </form>

          </div>

        </div>

      </div>
    </section>
  );
}