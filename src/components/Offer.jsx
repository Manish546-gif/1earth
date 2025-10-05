import React from 'react';
import { motion } from "framer-motion";

export default function Offer() {
  return (
    <section className="relative w-full h-[60vh] bg-black flex items-center justify-center px-6 md:px-12 lg:px-20">
      <div className="text-center text-white max-w-4xl mx-auto">
        {/* Title */}
        <motion.h1
          className="text-4xl md:text-6xl lg:text-7xl  mb-8 leading-tight uppercase "
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          WHAT WE OFFER
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="text-lg md:text-xl leading-[1.5rem] opacity-90 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          Each project by One Earth Properties is a reflection of our commitment to excellence, sustainability, every space crafted to offer unmatched quality and long-term value.
        </motion.p>
      </div>
    </section>
  );
}
