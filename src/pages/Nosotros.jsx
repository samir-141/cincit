// src/pages/Nosotros.jsx

import { useState } from 'react';
import { motion } from 'framer-motion';
import { pageVariants, pageTransition } from '../animations';
import Modal from '../components/Modal'; 
import { 
  // Iconos de Temáticas
  FaBrain, FaDatabase, FaShieldAlt, FaRobot, FaCode, 
  FaChartBar, FaProjectDiagram, FaNetworkWired,
  // Iconos para Agendas
  FaMicrophone, FaClock, FaLaptopCode 
} from 'react-icons/fa'; 

// --- 1. ESTRUCTURAS DE DATOS ---
const stats = [
  { value: '+10', label: 'Ponencias' },
  { value: '+6', label: 'Ediciones' },
  { value: '+15', label: 'Temáticas' },
  { value: '+4', label: 'Talleres' }
];

const timelineData = [
  { "year": "2015", "title": "COMAREIS I",  "desc": "Nace el congreso como evento macro-regional de Ingeniería de Sistemas en la Universidad Nacional José María Arguedas (UNAJMA)." },
  { "year": "2016", "title": "COMAREIS II", "desc": "II Congreso Macro-Regional de Ingeniería de Sistemas - UNAJMA, incluyó concursos de programación y talleres." },
  { "year": "2017", "title": "COMAREIS III", "desc": "III edición del congreso COMAREIS; participación ampliada y enfoque en tecnologías emergentes en Ingeniería de Sistemas." },
  { "year": "2018", "title": "CINCIT I",   "desc": "I Congreso Internacional de Computación e Innovación Tecnológica (CINCIT) en la UNAJMA, transición hacia evento internacional." },
  { "year": "2019", "title": "CINCIT II",  "desc": "II CINCIT; se realizó del 23 al 27 de septiembre en Andahuaylas, con ponentes internacionales." },
  { "year": "2020", "title": "CINCIT III", "desc": "III CINCIT – modalidad virtual, debido a la pandemia; evento organizado por la UNAJMA." },
  { "year": "2023", "title": "CINCIT IV",  "desc": "IV CINCIT; reactivación presencial tras pandemia, con gran asistencia." },
  { "year": "2024", "title": "CINCIT V",   "desc": "V CINCIT; consolidación del evento internacional con talleres, ciberseguridad y ciencia de datos." },
  { "year": "2025", "title": "CINCIT VI",  "desc": "VI CINCIT; desarrollado el 10-13 de noviembre de 2025 en Andahuaylas, con temática de IA, ciencia de datos y ciberseguridad." }
];

// 2. Datos de las temáticas (extraídos de la web)
const tematicasData = [
  { icon: FaBrain, title: 'Inteligencia Artificial', desc: 'Aprendizaje automático, lenguaje humano y aspectos éticos.' },
  { icon: FaDatabase, title: 'Ciencia de Datos', desc: 'Transformación de información en conocimiento para decisiones estratégicas.' },
  { icon: FaShieldAlt, title: 'Ciberseguridad', desc: 'Protección de sistemas y datos contra amenazas digitales.' },
  { icon: FaRobot, title: 'Robótica', desc: 'Automatización e interacción hombre-máquina, aplicaciones industriales.' },
  { icon: FaCode, title: 'Ingeniería de Software', desc: 'Ciclo de vida del desarrollo y arquitecturas distribuidas (Microfrontends).' },
  { icon: FaChartBar, title: 'Power BI y Analítica', desc: 'Uso de Power BI para análisis de datos e inteligencia artificial.' },
  { icon: FaProjectDiagram, title: 'Gestión de Proyectos con IA', desc: 'Liderazgo de equipos y optimización de la planificación usando IA.' },
  { icon: FaNetworkWired, title: 'Networking y Carrera', desc: 'Oportunidades de networking y posgrados en el extranjero.' },
];

// --- NUEVOS DATOS (ORGANIZADOS POR DÍA) ---

const ponenciasData = {
  // Las llaves (keys) serán los nombres de las pestañas
  "10 Nov": [
    { time: '09:00 AM', title: 'El Futuro de los LLMs', speaker: 'Dr. Alan Turing' },
    { time: '10:30 AM', title: 'Arquitecturas RAG con LangChain', speaker: 'José Miguel Amaya' },
  ],
  "11 Nov": [
    { time: '09:00 AM', title: 'Ética en la IA', speaker: 'Dra. Ada Lovelace' },
    { time: '10:30 AM', title: 'Microfrontends en la Práctica', speaker: 'Ing. Grace Hopper' },
  ],
  "12 Nov": [
    { time: '09:00 AM', title: 'Computación Cuántica: Un Vistazo', speaker: 'Dr. Richard Feynman' },
  ]
};

const talleresData = {
  "10 Nov": [
    { time: '02:00 PM', title: 'Taller de Power BI desde Cero', instructor: 'Especialista 1' },
  ],
  "11 Nov": [
    { time: '02:00 PM', title: 'Taller de Ciberseguridad Ofensiva', instructor: 'Especialista 2' },
  ],
  "12 Nov": [
    { time: '02:00 PM', title: 'Taller de Robótica con Arduino', instructor: 'Especialista 3' },
    { time: '04:00 PM', title: 'Taller de Git y GitHub Colaborativo', instructor: 'Especialista 4' },
  ]
};

// --- VARIANTES DE ANIMACIÓN (sin cambios) ---
const containerVariants = { in: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } } };
const itemVariants = { initial: { opacity: 0, y: 20 }, in: { opacity: 1, y: 0 } };


// --- 2. SUB-COMPONENTE INTERNO (NUEVO) ---
// Este componente crea la UI de Pestañas (Tabs)
// Recibe la data (ponenciasData o talleresData)

function ScheduleTabs({ data }) {
  // Obtenemos los días (los nombres de las pestañas)
  const days = Object.keys(data);
  
  // Estado interno para saber qué día/pestaña está activa
  const [activeDay, setActiveDay] = useState(days[0]);

  return (
    <div>
      
      {/* Contenedor de las Pestañas (Botones) */}
<div className="flex items-center justify-center">
        {days.map((day) => (
          <button
            key={day}
            onClick={() => setActiveDay(day)}
            className={`
              py-2 px-4 font-semibold rounded-t-lg transition-all
              ${activeDay === day 
                ? 'bg-blue-600 text-white' // Estilo activo
                : 'text-gray-400 hover:bg-white/10' // Estilo inactivo
              }
            `}
          >
            {day}
          </button>
        ))}
      </div>
       
      {/* Contenido de la Pestaña Activa (Animado) */}
      <motion.div
        // Le damos una 'key' única para que Framer Motion detecte el cambio
        key={activeDay} 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="space-y-4 max-h-[50vh] overflow-y-auto pr-2"
      >
        {data[activeDay].map((item, index) => (
          <div key={index} className="flex gap-4 p-4 bg-white/5 rounded-lg">
            <FaClock className="text-blue-300 mt-1 flex-shrink-0" size={16} />
            <div>
              <p className="text-gray-300 text-sm">{item.time}</p>
              <h4 className="font-semibold text-white">{item.title}</h4>
              <div className="flex items-center gap-2 text-sm text-blue-300 mt-1">
                {/* Diferenciamos si es 'speaker' o 'instructor' */}
                {item.speaker ? (
                  <>
                    <FaMicrophone size={14} />
                    <span>{item.speaker}</span>
                  </>
                ) : (
                  <>
                    <FaLaptopCode size={14} />
                    <span>{item.instructor}</span>
                  </>
                )}
              </div>
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  );
}


// --- 3. COMPONENTE PRINCIPAL ---
function Nosotros() {
  // --- Estados de los Modales (Ahora 4) ---
  const [isEdicionesModalOpen, setIsEdicionesModalOpen] = useState(false);
  const [isTematicasModalOpen, setIsTematicasModalOpen] = useState(false);
  const [isPonenciasModalOpen, setIsPonenciasModalOpen] = useState(false); // NUEVO
  const [isTalleresModalOpen, setIsTalleresModalOpen] = useState(false); // NUEVO

  return (
    <motion.div
      initial="initial"
      animate="in"
      exit="out"
      variants={pageVariants}
      transition={pageTransition}
       className="container mx-auto px-6 py-10 min-h-screen flex flex-col items-center justify-center text-center"
    >
      <h2 className="text-4xl font-bold text-center mb-6">¿Qué es CINCIT?</h2>
      
      <motion.p 
        className="text-lg max-w-3xl mx-auto text-center text-gray-300 mb-12"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, transition: { delay: 0.2, duration: 0.5 } }}
      >
        El <strong>Congreso Internacional de Computación e Innovación Tecnológica (CINCIT)</strong> es un evento académico y científico organizado por la Universidad Nacional José María Arguedas (UNAJMA) De la Escuela Profecional Ingenieria de Sistemas (EPIS), que reúne a especialistas nacionales e internacionales de alto nivel en las áreas de inteligencia artificial, ciencia de datos, computación, software, ciberseguridad, robótica y tecnologías emergentes.
      </motion.p>

      {/* Cuadrícula de Estadísticas */}
      <motion.div 
        className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto"
        variants={containerVariants}
        initial="initial"
        animate="in"
      >
        {stats.map((stat) => {
          // --- Lógica de Estilos y Clicks (Actualizada) ---
          const isClickable = 
            stat.label === 'Ediciones' || 
            stat.label === 'Temáticas' ||
            stat.label === 'Ponencias' ||
            stat.label === 'Talleres';
          
          return (
            <motion.div
              key={stat.label}
              className={`
                bg-white/10 backdrop-blur-lg p-6 rounded-xl shadow-lg text-center
                ${isClickable 
                  ? 'cursor-pointer transition-all hover:bg-white/20 hover:scale-105' 
                  : ''
                }
              `}
              variants={itemVariants}
              onClick={() => {
                if (stat.label === 'Ediciones') setIsEdicionesModalOpen(true);
                if (stat.label === 'Temáticas') setIsTematicasModalOpen(true);
                if (stat.label === 'Ponencias') setIsPonenciasModalOpen(true); // NUEVO
                if (stat.label === 'Talleres') setIsTalleresModalOpen(true); // NUEVO
              }}
            >
              <span className="text-5xl font-extrabold text-blue-400">{stat.value}</span>
              <p className="text-xl text-gray-200 mt-2">{stat.label}</p>
            </motion.div>
          );
        })}
      </motion.div>

      {/* --- Renderizado de los 4 Modales --- */}
{/* MODAL 1: EDICIONES (Actualizado con scroll) */}
      <Modal show={isEdicionesModalOpen} onClose={() => setIsEdicionesModalOpen(false)}>
        <h3 className="text-2xl font-bold mb-6 text-center text-blue-300">
          Historial de Ediciones CINCIT
        </h3>
        
        {/* 2. === DIV CONTENEDOR CON SCROLL === */}
        <div className="max-h-[60vh] overflow-y-auto pr-3">
          <div className="relative pl-6 border-l-2 border-blue-500/30">
            {timelineData.map((item, index) => (
              <div key={index} className="mb-8">
                
                <span className="absolute -left-3 flex items-center justify-center w-5 h-5 bg-blue-600 rounded-full ring-4 ring-blue-900/50"></span>
                <span className="bg-blue-500/20 text-blue-200 text-sm font-semibold px-2.5 py-0.5 rounded-full">{item.year}</span>
                <h4 className="text-lg font-semibold text-white mt-2">{item.title}</h4>
                <p className="text-gray-300 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </Modal>

      {/* 6. MODAL 2: TEMÁTICAS (¡NUEVO!) */}
      <Modal show={isTematicasModalOpen} onClose={() => setIsTematicasModalOpen(false)}>
        <h3 className="text-2xl font-bold mb-6 text-center text-blue-300">
          Temáticas del Congreso
        </h3>
        {/* Usamos una lista para mostrar los temas */}
        <ul className="space-y-4 max-h-[60vh] overflow-y-auto pr-2">
          {tematicasData.map((tema) => {
            const Icon = tema.icon; // Obtenemos el componente del ícono
            return (
              <li key={tema.title} className="flex items-start gap-4">
                {/* Ícono */}
                <div className="flex-shrink-0 bg-blue-500/20 p-3 rounded-full mt-1">
                  <Icon className="text-blue-300" size={20} />
                </div>
                {/* Texto */}
                <div>
                  <h4 className="font-semibold text-lg text-white">{tema.title}</h4>
                  <p className="text-gray-300 text-sm">{tema.desc}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </Modal>
    
     

      {/* MODAL 3: PONENCIAS (NUEVO) */}
      <Modal show={isPonenciasModalOpen} onClose={() => setIsPonenciasModalOpen(false)}>
        <h3 className="text-2xl font-bold mb-6 text-center text-blue-300">
          Agenda de Ponencias
        </h3>
        {/* Usamos nuestro nuevo sub-componente */}
        <ScheduleTabs data={ponenciasData} />
      </Modal>

      {/* MODAL 4: TALLERES (NUEVO) */}
      <Modal show={isTalleresModalOpen} onClose={() => setIsTalleresModalOpen(false)}>
        <h3 className="text-2xl font-bold mb-6 text-center text-blue-300">
          Agenda de Talleres
        </h3>
        {/* Reutilizamos el sub-componente */}
        <ScheduleTabs data={talleresData} />
      </Modal>

    </motion.div>
  );
}

export default Nosotros;