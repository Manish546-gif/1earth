import { motion } from "framer-motion"
import OneEarthSolara from "../assets/OneEarthSolara.jpg";
import Meadows from "../assets/Meadows.jpg";
import ValleyGreen from "../assets/ValleyGreen.jpg";
import Aranya from "../assets/Aranya.jpg";
import AllProject5 from '../assets/AllProject5.jpg';
import AllProject6 from '../assets/AllProject6.jpg';
import AllProject7 from '../assets/AllPRoject7.jpg';
import AllProject8 from '../assets/AllProject8.jpg';
import AllProject9 from '../assets/AllProject9.jpg';


export default function ContactGallery() {
  // You can replace these with actual project data
  const projects = [
    { id: 1,  image: OneEarthSolara },
    { id: 2,  image: Meadows  },
    { id: 3,  image:ValleyGreen  },
    { id: 4,  image: Aranya },
    { id: 5,  image: AllProject5 },
    { id: 6,  image:  AllProject6 },
    { id: 7,  image:   AllProject7 }, 
    { id: 8,  image:   AllProject8 },
    { id: 9,  image:   AllProject9 },
  ]

  return (
    <section className="relative py-20 px-8 bg-black">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="relative aspect-[4/3] rounded-lg overflow-hidden group cursor-pointer"
            >
              
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300"></div>
              
              {/* Placeholder for project images */}
              {project.image ? (
                <img 
                  src={project.image} 
                  alt=""
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-600">
                  <span className="text-2xl font-light">Project {project.id}</span>
                </div>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
