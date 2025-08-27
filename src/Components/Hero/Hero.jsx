import { Link } from 'react-scroll';
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <motion.div
      id="hero"
      className="relative h-screen bg-black flex justify-center items-center px-6 text-center"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}>
      <div className="absolute inset-0 bg-black opacity-50"></div>
      <div className="relative z-10 flex flex-col justify-center items-center">
     <motion.h1  className="text-amber-500 font-extrabold text-5xl sm:text-6xl md:text-7xl lg:text-8xl mb-4"  initial={{ opacity: 0, y: -20 }}  animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.3 }}
     >  TaskFlow
     </motion.h1>
     <motion.h3  className="text-white text-lg sm:text-xl md:text-2xl mb-8"  initial={{ opacity: 0, y: -10 }}  animate={{ opacity: 1, y: 0 }}  transition={{ duration: 1, delay: 0.5 }}>Manage your day, your way
     </motion.h3>
     <motion.div  initial={{ opacity: 0, y: 10 }}  animate={{ opacity: 1, y: 0 }}  transition={{ duration: 1, delay: 0.7 }}
     >  <Link to="features" smooth={true} duration={500}>    <button className="bg-amber-500 text-white font-bold px-8 py-3 rounded-lg text-lg hover:bg-amber-400 transition">      Get Started    </button>  </Link>
     </motion.div>
      </div>
    </motion.div>
  );
}
