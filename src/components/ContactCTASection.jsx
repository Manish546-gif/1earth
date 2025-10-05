import { motion } from "framer-motion";

function ContactCTASection() {
  return (
    <section className="relative overflow-hidden bg-black px-6 pb-36 pt-28 text-white sm:px-12 lg:px-24">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black via-black/85 to-transparent" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-b from-transparent via-black/80 to-black" aria-hidden="true" />
      <div className="relative mx-auto max-w-4xl space-y-8 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-3xl font-serif uppercase  sm:text-5xl"
        >
          Ready to build your legacy?
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
          className="text-base leading-relaxed text-white/70 sm:text-lg"
        >
          Join the One Earth Properties family and experience the future of real estate.
          From premium agricultural lands to luxury villas, we create spaces where your
          family&apos;s legacy thrives for generations.
        </motion.p>
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="inline-flex items-center gap-4 rounded-full border border-white/40 px-10 py-3 text-xs uppercase  text-white transition hover:border-white"
        >
          Start Your Journey
          <span aria-hidden="true" className="text-lg">→</span>
        </motion.button>
      </div>
    </section>
  );
}

export default ContactCTASection;
