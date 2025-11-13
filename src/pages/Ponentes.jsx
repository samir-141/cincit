// src/pages/Ponentes.jsx

import { useState } from 'react';
import { motion } from 'framer-motion';
import { pageVariants, pageTransition } from '../animations';
import { FaMicrophone, FaClock } from 'react-icons/fa';

// --- Importa tus imágenes de ponentes ---
import imgJoseAmaya from '../assets/FelixEloyJiminezChuque.webp'; // Ejemplo
import imgAdaLovelace from '../assets/FelixEloyJiminezChuque.webp'; // Ejemplo
import imgAlanTuring from '../assets/FelixEloyJiminezChuque.webp'; // Ejemplo
import imgGraceHopper from '../assets/FelixEloyJiminezChuque.webp'; // Ejemplo

// 1. === DATOS COMPLETOS DEL CRONOGRAMA ===
// (Combinamos los datos de ponentes con la estructura de días)
const cronogramaData = {
  // Las llaves (keys) serán los nombres de las pestañas
  "10 Nov": [
    { 
      id: 1,
      time: '09:00 AM', 
      title: 'El Futuro de los Motores Analíticos', 
      speaker: 'Dra. Ada Lovelace',
      bio: 'Pionera en la programación y visionaria de la computación moderna.',
      img: imgAdaLovelace
    },
    { 
      id: 2,
      time: '10:30 AM', 
      title: 'Arquitecturas RAG con LangChain', 
      speaker: 'José Miguel Amaya',
      bio: 'Especialista en desarrollo backend con Python e integración de LLMs.',
      img: imgJoseAmaya
    },
  ],
  "11 Nov": [
    { 
      id: 3,
      time: '09:00 AM', 
      title: 'Descifrando la Inteligencia Artificial', 
      speaker: 'Dr. Alan Turing',
      bio: 'Padre de la computación teórica y la IA, conocido por su trabajo en criptoanálisis.',
      img: imgAlanTuring
    },
    { 
      id: 4,
      time: '10:30 AM', 
      title: 'Compiladores Modernos y Microfrontends', 
      speaker: 'Ing. Grace Hopper',
      bio: 'Pionera de la programación y creadora del primer compilador.',
      img: imgGraceHopper
    },
  ],
  "12 Nov": [
    // (Puedes añadir más ponencias para este día)
    { 
      id: 5,
      time: '09:00 AM', 
      title: 'Computación Cuántica: Un Vistazo', 
      speaker: 'Dr. Richard Feynman',
      bio: 'Físico teórico conocido por su trabajo en la electrodinámica cuántica.',
      img: imgAdaLovelace // Reemplazar con imagen real
    },
  ]
};

// --- COMPONENTE DE LA PÁGINA ---
function Ponentes() {
  // 2. Obtenemos los días (los nombres de las pestañas)
  const days = Object.keys(cronogramaData);
  
  // 3. Estado para saber qué día/pestaña está activa
  // (Detectamos el día de hoy, 13 de Nov, pero como no hay datos,
  // mostramos el último día disponible por defecto)
  const [activeDay, setActiveDay] = useState(days[days.length - 1]);

  return (
    <motion.div
      initial="initial"
      animate="in"
      exit="out"
      variants={pageVariants}
      transition={pageTransition}
      className="container mx-auto px-6 py-10 mt-14"
    >
      <h2 className="text-4xl font-bold text-center mb-10">
        Cronograma de Ponencias
      </h2>

      {/* 4. Contenedor de las Pestañas (Botones de Días) */}
      <div className="flex justify-center gap-2 border-b border-white/10 mb-8">
        {days.map((day) => (
          <button
            key={day}
            onClick={() => setActiveDay(day)}
            className={`
              py-3 px-6 text-lg font-semibold rounded-t-lg transition-all
              ${activeDay === day 
                ? 'bg-blue-600 text-white shadow-lg' // Estilo activo
                : 'text-gray-400 hover:bg-white/10' // Estilo inactivo
              }
            `}
          >
            {day}
          </button>
        ))}
      </div>

      {/* 5. Contenido de la Pestaña Activa (Animado) */}
      <motion.div
        // Le damos una 'key' única para que Framer Motion detecte el cambio
        key={activeDay} 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="space-y-6" // Espacio entre cada tarjeta de ponencia
      >
        {cronogramaData[activeDay].map((item) => (
          <div 
            key={item.id} 
            className="flex flex-col md:flex-row gap-6 p-6 
                       bg-gradient-to-br from-[#1e293b] to-[#0f172a] 
                       rounded-xl shadow-lg"
          >
            {/* Imagen */}
            <img 
              src={item.img} 
              alt={item.speaker}
              className="w-full md:w-32 h-48 md:h-32 rounded-lg object-cover flex-shrink-0"
            />
            
            {/* Información */}
            <div className="flex-grow">
              {/* Hora y Título */}
              <div className="flex items-center gap-2 mb-2">
                <FaClock className="text-blue-300" />
                <span className="text-md font-semibold text-blue-300">{item.time}</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">{item.title}</h3>
              
              {/* Ponente */}
              <div className="flex items-center gap-2 mb-3">
                <FaMicrophone className="text-gray-400" />
                <span className="text-lg text-gray-200">{item.speaker}</span>
              </div>
              
              {/* Bio */}
              <p className="text-gray-400 text-sm">{item.bio}</p>
            </div>
          </div>
        ))}
      </motion.div>
    </motion.div>
  );
}

export default Ponentes;