import { motion } from "framer-motion"

export default function ProjectHero() {
  return (
    <motion.section
      className="relative h-screen flex items-end"
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 1, ease: "easeOut" }}
    >
      <div className="relative z-10 w-full flex justify-center">
        <motion.p
          className="absolute left-6 md:left-12 lg:left-20 text-sm md:text-base tracking-[0.2em] text-white "
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          OUR PROJECTS
        </motion.p>
        <motion.h1
          className="text-7xl md:text-8xl lg:text-9xl  leading-[0.9] text-white text-left"
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          SPACES<br />
          THAT SPEAK.<br />
          LEGACIES<br />
          THAT LAST.
        </motion.h1>
        
      </div>
    </motion.section>
  )
}