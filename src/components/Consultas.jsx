// src/components/Consultas.jsx

import { motion } from 'framer-motion';
// Importamos los íconos
import { FaWhatsapp, FaEnvelope } from 'react-icons/fa';

// Datos de contacto
const whatsappNumber = "+51982972208";
const emailAddress = "cincit@unajma.edu.pe";

// URL formateada para el enlace de WhatsApp
const whatsappUrl = `https://wa.me/${whatsappNumber}?text=Hola,%20tengo%20una%20consulta%20sobre%20el%20CINCIT...`;
// URL formateada para el enlace de Email
const emailUrl = `mailto:${emailAddress}?subject=Consulta%20sobre%20CINCIT`;

// Misma animación de aparición
const sectionVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { 
      duration: 0.5, 
      ease: 'easeOut' 
    } 
  }
};

function Consultas() {
  return (
    // Fondo ligeramente diferente para separar la sección
    <div className="bg-white/5 mb-25">
      <motion.section 
        className="container mx-auto px-6 py-16 text-center"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <h2 className="text-3xl font-bold mb-4">
          ¿Tienes alguna consulta?
        </h2>
        <p className="text-lg text-gray-300 max-w-xl mx-auto mb-8">
          No dudes en contactarnos. Nuestro equipo está listo para ayudarte con tus preguntas sobre inscripciones, ponencias o el evento en general.
        </p>

        {/* Contenedor de Botones */}
        <div className="flex flex-col md:flex-row gap-4 justify-center">
          {/* Botón de WhatsApp */}
          <a
            href={whatsappUrl}
            target="_blank" // Abre en una nueva pestaña
            rel="noopener noreferrer" // Buena práctica de seguridad
            className="flex items-center justify-center gap-3 px-6 py-3 bg-green-500 text-white font-semibold rounded-full text-lg hover:bg-green-400 transition-all transform hover:scale-105"
          >
            <FaWhatsapp size={24} />
            <span>Contactar por WhatsApp</span>
          </a>

          {/* Botón de Email */}
          <a
            href={emailUrl}
            className="flex items-center justify-center gap-3 px-6 py-3 bg-gray-600 text-white font-semibold rounded-full text-lg hover:bg-gray-500 transition-all transform hover:scale-105"
          >
            <FaEnvelope size={24} />
            <span>Enviar un Correo</span>
          </a>
        </div>
      </motion.section>
    </div>
  );
}

export default Consultas;