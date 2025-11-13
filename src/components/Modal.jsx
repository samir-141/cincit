// src/components/Modal.jsx

import { motion, AnimatePresence } from 'framer-motion';
// Usaremos un ícono de "Cerrar"
import { IoClose } from 'react-icons/io5';

// Animaciones para el fondo oscuro (backdrop)
const backdropVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

// Animaciones para el panel del modal
const modalVariants = {
  hidden: {
    opacity: 0,
    scale: 0.9,
    y: 50 // Empezará 50px más abajo
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: 'spring', damping: 15, stiffness: 200 }
  },
  exit: {
    opacity: 0,
    scale: 0.9,
    y: 50
  }
};

/**
 * Componente de Modal genérico
 * @param {boolean} show - Controla si el modal se muestra o no
 * @param {function} onClose - Función que se llama para cerrar el modal
 * @param {React.ReactNode} children - El contenido que irá DENTRO del modal
 */
function Modal({ show, onClose, children }) {
  // AnimatePresence es clave para permitir la animación de *salida*
  return (
    <AnimatePresence>
      {show && (
        <>
          {/* 1. El Fondo Oscuro (Backdrop) */}
          <motion.div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
            variants={backdropVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            onClick={onClose} // Cierra el modal al hacer clic en el fondo
          />

          {/* 2. El Contenedor del Modal */}
          <motion.div
            className="fixed inset-0 m-auto w-11/12 max-w-2xl h-fit z-50"
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            {/* 3. El Panel de Contenido */}
            <div className="bg-gradient-to-br from-[#1e293b] to-[#0f172a] rounded-xl shadow-2xl p-6 relative text-white">
              
              {/* Botón de Cerrar */}
              <button
                onClick={onClose}
                className="absolute top-3 right-3 text-gray-400 hover:text-white transition-all"
                aria-label="Cerrar modal"
              >
                <IoClose size={24} />
              </button>
              
              {/* 4. El Contenido (Timeline) se insertará aquí */}
              {children}

            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export default Modal;