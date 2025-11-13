// src/components/ComoLlegar.jsx

import { motion } from 'framer-motion';
import { FaMapMarkerAlt } from 'react-icons/fa';

// Variantes de animación
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { 
      duration: 0.8,
      ease: "backOut"
    } 
  }
};

function ComoLlegar() {
  const preciseAddress = "8MP2+8C, Andahuaylas 03701, Perú";
  const administrativeAddress = "Referencia: Jr. Juan Francisco Ramos N° 380";
  
  // Tu enlace de Google Maps
  const mapEmbedUrl = "xvideos.com";

  return (
    <motion.section 
      id="como-llegar-seccion"
      className="container mx-auto px-6 py-16"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      <motion.h2 
        className="text-3xl font-bold text-center mb-10"
        variants={itemVariants}
      >
        ¿Cómo Llegar?
      </motion.h2>
      
      <div className="grid md:grid-cols-2 gap-8 items-center">
        {/* Columna de Texto */}
        <motion.div 
          className="text-center md:text-left"
          variants={itemVariants}
        >
          <h3 className="text-2xl font-semibold text-blue-300">
            Ubicación del Evento (UNAJMA)
          </h3>
          <div className="flex items-center justify-center md:justify-start gap-2 text-lg text-gray-300 mt-2">
            <FaMapMarkerAlt className="flex-shrink-0" />
            <span>{preciseAddress}</span>
          </div>
          <p className="text-gray-400 mt-2">
            {administrativeAddress}
          </p>
          <p className="text-gray-400 mt-4">
            El mapa muestra la ubicación exacta del evento en las instalaciones de la Universidad Nacional José María Arguedas.
          </p>
        </motion.div>

        {/* Columna del Mapa */}
        <motion.div 
          className="relative w-full h-80 rounded-xl overflow-hidden shadow-2xl 
                     bg-gradient-to-br from-blue-600/20 to-indigo-700/20 p-1"
          variants={itemVariants}
        >
          <div className="w-full h-full rounded-lg overflow-hidden">
                 
          <iframe
          src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d815.014207142026!2d-73.3496976831405!3d-13.664891232914314!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x916d29f061fc8823%3A0x81785c36cb372aa2!2sAuditorio%20Central%20-%20UNAJMA!5e0!3m2!1ses-419!2sus!4v1763009145741!5m2!1ses-419!2sus"
          width="100%"
          height="450"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Ubicación UNAJMA"
          className="rounded-lg w-full"
        />

          </div>
        </motion.div>
      </div>
    </motion.section>
);
}

export default ComoLlegar;