import React from 'react';
import AboutLAndingImg1 from '../assets/AboutLandingImg1.jpg';
import { motion } from 'framer-motion';


const AboutLandingImageSec = () => {
  return (
    <div className="h-[90vh] w-[90%] mx-auto  bg-black  flex items-center justify-center rounded-lg overflow-hidden mt-20 mb-20">
       <motion.img initial={{opacity:0, y:100}}
        whileInView={{opacity:1, y:0}}
        viewport={{once:true}}
        transition={{duration:1, ease:"easeOut"}}
        whileHover={{scale:1.05}}
        className='' src={AboutLAndingImg1} alt="" />
    </div>
  );
};

export default AboutLandingImageSec;