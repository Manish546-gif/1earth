import React from 'react';
import AboutNature from '../assets/AboutNature.jpg';
import { motion } from 'framer-motion';


const AboutNatureImg = () => {
  return (
    <div className="h-[90vh] rounded-lg w-[90%] mx-auto  bg-black  flex items-center justify-center overflow-hidden mt-20 mb-20">
       <motion.img initial={{opacity:0, y:100}}
        whileInView={{opacity:1, y:0}}
        viewport={{once:true}}
        transition={{duration:1, ease:"easeOut"}}
        whileHover={{scale:1.05}}
        className='' src={AboutNature} alt="" />
    </div>
  );
};

export default AboutNatureImg;