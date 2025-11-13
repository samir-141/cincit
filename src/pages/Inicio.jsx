// src/pages/Inicio.jsx

import { motion } from 'framer-motion';
import { pageVariants, pageTransition } from '../animations';
import Hero from '../components/Hero'; 
import ComoLlegar from '../components/ComoLlegar';
import Consultas from '../components/Consultas';

function Inicio() {
  return (
    <motion.div
      initial="initial"
      animate="in"
      exit="out"
      variants={pageVariants}
      transition={pageTransition}
    >
      {/* Este es el orden correcto. NADA MÁS. */}
      <Hero />
      <ComoLlegar />
      <Consultas />
    </motion.div>
  );
}

export default Inicio;