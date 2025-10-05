import { motion } from "framer-motion";

const CONTACT_SECTIONS = [
  {
    title: "Office Address",
    lines: [
      "One Earth Properties",
      "101 A, Zen Square",
      "Kharadi, Pune",
      "Pincode - 411014",
    ],
  },
  {
    title: "Phone Numbers",
    lines: [
      "Sales: +91 98XXXXXXX",
      "Support: +91 98XXXXXXX",
      "General: +91 98XXXXXXX",
    ],
  },
  {
    title: "Email Addresses",
    lines: [
      "General: inquiries@oneearthproperties.com",
      "Sales: sales@oneearthproperties.com",
      "Support: support@oneearthproperties.com",
    ],
  },
  {
    title: "Business Hours",
    lines: [
      "Monday – Friday: 9:00 AM – 7:00 PM",
      "Saturday: 10:00 AM – 6:00 PM",
      "Sunday: 11:00 AM – 5:00 PM",
    ],
  },
];

function ContactInfoSection() {
  return (
    <section className="relative bg-black px-6 pb-32 pt-24 text-white sm:px-12 sm:pt-28 lg:px-24 lg:pt-32">
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black via-black/80 to-transparent" aria-hidden="true" />
      <div className="relative mx-auto max-w-6xl space-y-16">
        <div className="grid gap-10 text-white lg:grid-cols-[1.4fr_1fr] lg:items-start">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="space-y-4"
          >
            <p className="text-xs uppercase  text-white/40">Contact Information</p>
            <h2 className="text-4xl font-serif uppercase  text-white sm:text-5xl">
              Let’s build something remarkable together.
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
            className="space-y-2 text-right"
          >
            <p className="text-xs uppercase  text-white/40">Send us a message</p>
            <p className="text-sm text-white/60">
              Tell us about your vision and we’ll reach out with tailored possibilities.
            </p>
          </motion.div>
        </div>

        <div className="grid gap-16 lg:grid-cols-[1.3fr_1fr]">
          <div className="space-y-10">
            {CONTACT_SECTIONS.map((section) => (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="border-b border-white/10 pb-6 last:border-none last:pb-0"
              >
                <p className="text-sm uppercase  text-white/45">
                  {section.title}
                </p>
                <ul className="mt-4 space-y-1 text-lg text-white/80">
                  {section.lines.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          <motion.form
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
            className="flex flex-col gap-8"
          >
            <div className="space-y-3">
              <label className="text-xs uppercase  text-white/45">Full Name *</label>
              <input
                type="text"
                required
                className="w-full border-b border-white/20 bg-transparent pb-3 text-white placeholder:text-white/30 focus:border-white focus:outline-none"
                placeholder="Enter your name"
              />
            </div>
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="space-y-3">
                <label className="text-xs uppercase  text-white/45">Email *</label>
                <input
                  type="email"
                  required
                  className="w-full border-b border-white/20 bg-transparent pb-3 text-white placeholder:text-white/30 focus:border-white focus:outline-none"
                  placeholder="you@email.com"
                />
              </div>
              <div className="space-y-3">
                <label className="text-xs uppercase  text-white/45">Phone *</label>
                <input
                  type="tel"
                  required
                  className="w-full border-b border-white/20 bg-transparent pb-3 text-white placeholder:text-white/30 focus:border-white focus:outline-none"
                  placeholder="(+91) 00000 00000"
                />
              </div>
            </div>
            <div className="space-y-3">
              <label className="text-xs uppercase  text-white/45">Message *</label>
              <textarea
                required
                rows={5}
                className="w-full border-b border-white/20 bg-transparent pb-3 text-white placeholder:text-white/30 focus:border-white focus:outline-none"
                placeholder="Tell us how we can help"
              />
            </div>
            <div className="flex justify-end">
              <button
                type="submit"
                className="flex items-center gap-3 rounded-full border border-white/30 px-8 py-3 text-xs uppercase  text-white transition hover:border-white"
              >
                Send Message
                <span aria-hidden="true" className="text-lg">→</span>
              </button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

export default ContactInfoSection;
