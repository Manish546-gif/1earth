import { motion } from "framer-motion"

export default function ProjectPhilosophy() {
  return (
    <motion.section
      className="relative py-32"
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 1, ease: "easeOut" }}
    >
      <div className="relative z-10 px-6  lg:px-20 max-w-3xl ml-auto">
        <motion.div
          className="text-right"
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <p className="text-xl text-start md:text-2xl mb-8 leading-relaxed ">
            Every project is more than construction, it's a narrative shaped by context, culture, and community.
          </p>
          <p className="text-xl text-start md:text-2xl leading-relaxed ">
            At One Earth Properties, we approach each development as an opportunity to create environments that feel alive: places where architecture, landscape, and human experience converge.
          </p>
        </motion.div>
      </div>

      {/* Thoughtful Design Section */}
      <div className="relative z-10 px-6 md:px-12 lg:px-20 max-w-7xl mx-auto mt-48 pt-32">
        <motion.p
          className="text-sm tracking-[0.2em] mb-16 opacity-80 "
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          THOUGHTFUL DESIGN
        </motion.p>
        <motion.h2
          className="text-3xl md:text-5xl lg:text-6xl  leading-tight mb-24 max-w-5xl"
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          style={{fontFamily:"Barlow"}}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          We believe design should resonate on every level. From proportions that inspire awe to details that invite touch, each project is crafted to engage the senses and elevate everyday living.
        </motion.h2>
      </div>
    </motion.section>
  )
}