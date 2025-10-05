import { motion } from "framer-motion";

export default function BrandSection() {
  return (
    <div className="flex-1 flex flex-col mb-100 items-center justify-center px-6 md:px-12 lg:px-10">
      <motion.h2
        className="text-[16vw]  font-Grenda text-center mb-30 leading-none"
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        ONE EARTH
      </motion.h2>

      <motion.h3
        className="text-xl md:text-2xl  font-medium text-center mb-26 tracking-wider"
        initial={{ opacity: 0, y: 100 }}
        style={{ fontFamily: 'Barlow' }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        WHY CHOOSE US?
      </motion.h3>

      <div className="relative  grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 max-w-6xl w-full">
        <motion.div
          className="w-85 ml-[-130px] absolute space-y-4"
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.4 }}
        >
          <h4  style={{ fontFamily: 'Barlow' }} className="text-xl   font-medium">PREMIUM QUALITY</h4>
          <p className="text-lg leading-relaxed opacity-90">
          
Meticulously developed plots with clear titles, world-class infrastructure, and attention to detail ensuring luxury, sustainability, and long-term value.
          </p>
        </motion.div>

        <motion.div
          className="w-85  absolute left-200 top-40 space-y-4"
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.6 }}
        >
          <h4  style={{ fontFamily: 'Barlow' }} className="text-xl  font-medium">INTEGRATED SOLUTIONS</h4>
          <p className="text-lg leading-relaxed opacity-90">
       
From acquiring land to developing vibrant communities and villas, we provide end-to-end solutions for seamless experience.
          </p>
        </motion.div>

        <motion.div
          className="absolute w-85  top-90 right-180  w-70 mb- space-y-4"
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.8 }}
        >
          <h4  style={{ fontFamily: 'Barlow' }} className="text-xl  font-medium"> Eco-conscious development</h4>
          <p className="text-lg leading-relaxed opacity-90  ">
         
Every project promotes green living, tree plantations, water conservation, and organic farming opportunities.
          </p>
        </motion.div>
      </div>
    </div>
  )
}
