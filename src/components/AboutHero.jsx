import { motion } from "framer-motion"

export default function AboutHero() {
  return (
    <section 
      className="relative h-screen flex items-center justify-center text-center"
    >
      <div className="relative text-start mt-50 z-10 px-6 md:px-12 lg:px-20 max-w-8xl mx-auto w-full">
        <motion.h1
          className="text-5xl md:text-7xl lg:text-8xl  leading-tight mb-8"
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          WHERE LAND<br />
          BECOMES<br />
          LEGACY
        </motion.h1>
        <motion.p
          className="text-lg md:text-xl lg:text-2xl  opacity-80 max-w-8xl mx-auto"
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          Sustainable environments with meaningful human connection.
        </motion.p>
      </div>
    </section>
  )
}