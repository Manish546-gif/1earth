import React from "react";
import { motion } from 'framer-motion';
import OfferImg1 from '../assets/Offersec1.jpg';
import OfferImg2 from '../assets/Offersec2.jpg';
import OfferImg3 from '../assets/Offersec3.png';
import OfferImg4 from '../assets/Offersec4.jpg';
function OfferSection() {
    return (
        <div className=" text-white h-[310vh] overflow-hidden bg-black px-20 py-10">
              <div className="flex h-[150vh] ">
                   <div className=" h-full rounded-lg w-1/2 overflow-hidden">
                      <motion.img
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          src={OfferImg1}
          alt="Modern living room interior"
          className="w-full h-[90vh] object-cover cursor-pointer"
        />
        <motion.h1
          className="mt-6 mb-6 text-2xl "
          initial={{ opacity: 0, y: 50 }}
          style={{fontFamily:"Barlow"}}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          Premium Farmhouse Plots
        </motion.h1>
        <motion.p
          className="text-xl"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
        >
          Thoughtfully planned and legally clear farmland communities designed to blend rural tranquility with modern infrastructure  offering secure, long-term investment and peaceful living.
        </motion.p>
                   </div >
                   <div className=" w-1/3 ml-50 mt-100 overflow-hidden  ">
                       <div className="rounded-lg overflow-hidden">
                         <motion.img
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          src={OfferImg2}
          alt="Modern living room interior"
          className=" w-full h-[70vh] object-cover cursor-pointer"
        />
                       </div>
         <motion.h1
           className="mt-4 mb-4 text-xl "
           initial={{ opacity: 0, y: 50 }}
           style={{fontFamily:"Barlow"}}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8, ease: "easeOut" }}
         >
           Villa Design & Construction
         </motion.h1>
        <motion.p
          className="text-lg"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          
        >
          Bespoke villa development from concept to completion. Each home is crafted with precision, sustainable design principles, and a deep respect for the landscape it inhabits.
        </motion.p>
                   </div>
              </div>
               <div className="flex h-[150vh] ">
                 <div className=" w-[23vw] ml-0 mr-40 mt-130  overflow-hidden rounded-lg">
                        <motion.img
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          src={OfferImg3}
          alt="Modern living room interior"
          className=" w-full h-[55vh] object-cover cursor-pointer"
        />
         <motion.h1
           className="mt-2 mb-2 text-lg "
           initial={{ opacity: 0, y: 50 }}
           whileInView={{ opacity: 1, y: 0 }}
           style={{fontFamily:"Barlow"}}
           viewport={{ once: true }}
           transition={{ duration: 0.8, ease: "easeOut" }}
         >
           Eco-Living Community Planning
         </motion.h1>
        <motion.p
          className="text-sm"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
        >
         We create integrated, sustainable communities that promote organic living, green spaces, and a connection with nature balancing modern comfort with ecological responsibility.
        </motion.p>
                   </div>
                   <div className=" h-full w-[30vw] ml-50 mt-40 overflow-hidden  rounded-lg">
                      <motion.img
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          src={OfferImg4}
          alt="Modern living room interior"
          className="w-full h-[72vh] object-cover cursor-pointer"
        />
        <motion.h1
          className="mt-6 mb-6 text-2xl "
          initial={{ opacity: 0, y: 50 }}
          style={{fontFamily:"Barlow"}}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          Land Acquisition & Advisory
        </motion.h1>
        <motion.p
          className="text-xl"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
        >
          Comprehensive guidance from land sourcing to documentation and registration. We ensure transparency, legal clarity, and a smooth journey toward secure property ownership.
        </motion.p>
                   </div >
              </div>
        </div>
    )
}
export default OfferSection;
