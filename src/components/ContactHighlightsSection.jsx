import { motion } from "framer-motion";

const HIGHLIGHTS = [
  {
    title: "Premium Quality",
    description:
      "We offer meticulously developed plots and homes with the highest standards of planning and development. Every detail reflects precision, luxury, and sustainability.",
  },
  {
    title: "Integrated Solutions",
    description:
      "From acquiring land to building villas and bungalows, our end-to-end solutions ensure a seamless journey for every client.",
  },
  {
    title: "Tailored Experiences",
    description:
      "Your vision is our mission. We work closely with you to design spaces that reflect your lifestyle, ensuring every project is as unique as you are.",
  },
];

function ContactHighlightsSection() {
  return (
    <section className="bg-black px-6 pb-28 text-white sm:px-12 lg:px-24">
      <div className="mx-auto grid max-w-6xl gap-20 lg:grid-cols-[1.1fr_1fr]">
        <div className="space-y-12">
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-xs uppercase  text-white/40"
          >
            Why choose One Earth Properties?
          </motion.p>
          <div className="space-y-10">
            {HIGHLIGHTS.map((highlight) => (
              <motion.div
                key={highlight.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="space-y-3"
              >
                <h3 className="text-xl font-semibold uppercase  text-white">
                  {highlight.title}
                </h3>
                <p className="text-base leading-relaxed text-white/70">
                  {highlight.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
          className="relative overflow-hidden rounded-[36px] border border-white/10 bg-white/[0.05] p-10 text-white/80"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-white/5" aria-hidden="true" />
          <div className="relative z-10">
            <p className="text-sm uppercase  text-white/55">Visit our office</p>
            <div className="mt-8 flex h-64 flex-1 items-center justify-center rounded-[28px] border border-white/15 bg-black/30 text-center text-white/65">
              <span className="max-w-xs text-sm uppercase  leading-relaxed">
                Interactive Map<br />One Earth Properties Office Location<br />Click to get directions
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default ContactHighlightsSection;
