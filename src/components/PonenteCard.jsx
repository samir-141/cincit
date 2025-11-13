// src/components/PonenteCard.jsx

import { motion } from 'framer-motion';

// Animación para cada tarjeta
const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { type: 'spring', damping: 15, stiffness: 100 }
  }
};

// El 'ponente' (con su info) se pasará como prop
function PonenteCard({ ponente }) {
  return (
    <motion.div
      variants={cardVariants}
      className="bg-gradient-to-br from-[#1e293b] to-[#0f172a] 
                 rounded-xl shadow-lg overflow-hidden 
                 transition-all hover:scale-105 hover:shadow-blue-500/20 "
    >
      {/* Imagen */}
      <img 
        src={ponente.img} 
        alt={`Foto de ${ponente.nombre}`}
        className="w-full h-48 object-cover" 
      />

      {/* Contenido de texto */}
      <div className="p-6">
        <h3 className="text-2xl font-bold text-white mb-1">
          {ponente.nombre}
        </h3>
        <p className="text-sm font-semibold text-blue-300 mb-3">
          {ponente.tema}
        </p>
        <p className="text-gray-300 text-sm">
          {ponente.bio}
        </p>
      </div>
    </motion.div>
  );
}

export default PonenteCard;