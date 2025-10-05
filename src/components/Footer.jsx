import { motion } from "framer-motion"
import footerImg from "../assets/footer-img.png"

export default function Footer() {
  return (
    <footer 
      className="relative  min-h-screen bg-cover bg-center bg-no-repeat flex items-end pb-10 "
      style={{ backgroundImage: `url(${footerImg})` }}
    >
      <div className="absolute inset-0  bg-black/50  bg-gradient-to-b from-black/90 to-transparent"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/0 via-black/20 to-black/60"></div>
      <div className="relative z-10 text-center px-6 md:px-5 lg:px-10 w-full  mx-auto">
        <div className="absolute top-0 left-0 right-0 "></div>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="mb-70 "
        >
          <h2 className="text-4xl md:text-2xl lg:text-4xl  text-white mb-28 leading-tight">
            inquires@oneearthproperties.com
          </h2>
        </motion.div>
        
        <motion.div 
          className="flex flex-wrap justify-between gap-8 md:gap-16 lg:gap-24 mb-2"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          
          <a 
            href="#address" 
            className="text-white text-lg md:text-xl  hover:opacity-70 transition-opacity cursor-pointer"
          >
            101 A, Zen Square, Kharadi, Pune, Pincode - 411014
          </a>
         <div className="flex flex-wrap justify-center gap-8 md:gap-16 lg:gap-24">
           <a 
            href="https://twitter.com" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-white text-lg md:text-xl  hover:opacity-70 transition-opacity cursor-pointer"
          >
            X
          </a>
          <a 
            href="https://instagram.com" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-white text-lg md:text-xl  hover:opacity-70 transition-opacity cursor-pointer"
          >
            Instagram
          </a>
          <a 
            href="https://linkedin.com" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-white text-lg md:text-xl  hover:opacity-70 transition-opacity cursor-pointer"
          >
            LinkedIn
          </a>
         </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 0.6, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="border-t border-gray-400"
        >
          <p className="text-white mt-3 text-start  text-xl md:text-base  opacity-60">
            ©2025 One Earth Properties | All rights are reserved.
          </p>
        </motion.div>
      </div>
    </footer>
  )
}