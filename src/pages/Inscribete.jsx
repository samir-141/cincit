// src/pages/Inscribete.jsx

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { pageVariants, pageTransition } from '../animations';
import { 
  FaCheckCircle, FaAddressCard, FaCalendarCheck, FaChalkboardTeacher, 
  FaTrophy, FaUniversity, FaEnvelope, FaLock, FaUser, FaFileUpload, FaIdCard
} from 'react-icons/fa';

// --- DATOS DE LA PÁGINA ---
const includedItems = [
  { icon: FaCheckCircle, text: 'Certificado de participación' },
  { icon: FaAddressCard, text: 'Carnet de Identificación (Credencial)' },
  { icon: FaChalkboardTeacher, text: 'Acceso a todas las ponencias' },
  { icon: FaCalendarCheck, text: 'Participación en talleres' },
  { icon: FaTrophy, text: 'Participación en concursos' },
];

// --- VARIANTES DE ANIMACIÓN PARA LOS PASOS ---
const stepVariants = {
  hidden: { opacity: 0, x: 50 },
  visible: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -50 }
};

// --- COMPONENTE DE LA PÁGINA ---
function Inscribete() {
  // 1. Estado para controlar el paso actual del formulario
  const [step, setStep] = useState(1);
  
  // 2. Estado para guardar los datos del formulario
  const [formData, setFormData] = useState({
    email: '',
    code: '',
    fullName: '',
    dni: '',
    voucher: null
  });

  // 3. Manejador para actualizar el formulario
  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: files ? files[0] : value
    }));
  };

  // 4. Función para simular el envío del formulario
  const handleSubmit = (e) => {
    e.preventDefault();
    // (Aquí iría la lógica de envío a un backend)
    console.log('Formulario enviado:', formData);
    setStep(4); // Ir al paso de "Éxito"
  };

  // 5. Función para renderizar el formulario del paso actual
  const renderStep = () => {
    switch (step) {
      case 1: // Paso 1: Pedir Email
        return (
          <motion.form
            key="step1"
            variants={stepVariants} initial="hidden" animate="visible" exit="exit"
            onSubmit={(e) => { e.preventDefault(); setStep(2); }}
            className="space-y-4"
          >
            <h3 className="text-xl font-semibold mb-3">Paso 1: Valida tu correo</h3>
            <div className="relative">
              <FaEnvelope className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input 
                type="email" name="email" placeholder="tu-correo@ejemplo.com"
                value={formData.email} onChange={handleChange} required
                className="w-full pl-10 pr-4 py-3 bg-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <button type="submit" className="w-full py-3 bg-blue-600 rounded-lg font-semibold hover:bg-blue-500 transition-all">
              Recibir código
            </button>
          </motion.form>
        );

      case 2: // Paso 2: Pedir Código
        return (
          <motion.form
            key="step2"
            variants={stepVariants} initial="hidden" animate="visible" exit="exit"
            onSubmit={(e) => { e.preventDefault(); setStep(3); }}
            className="space-y-4"
          >
            <h3 className="text-xl font-semibold mb-3">Paso 2: Código de Verificación</h3>
            <p className="text-sm text-gray-300 -mt-2 mb-3">
              Enviamos un código a <strong>{formData.email}</strong>
            </p>
            <div className="relative">
              <FaLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input 
                type="text" name="code" placeholder="Ingresa el código de 6 dígitos"
                value={formData.code} onChange={handleChange} required
                className="w-full pl-10 pr-4 py-3 bg-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <button type="submit" className="w-full py-3 bg-blue-600 rounded-lg font-semibold hover:bg-blue-500 transition-all">
              Verificar
            </button>
          </motion.form>
        );
        
      case 3: // Paso 3: Formulario Completo
        return (
          <motion.form
            key="step3"
            variants={stepVariants} initial="hidden" animate="visible" exit="exit"
            onSubmit={handleSubmit}
            className="space-y-4"
          >
            <h3 className="text-xl font-semibold mb-3">Paso 3: Completa tus datos</h3>
            {/* Nombre Completo */}
            <div className="relative">
              <FaUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input 
                type="text" name="fullName" placeholder="Nombre Completo"
                value={formData.fullName} onChange={handleChange} required
                className="w-full pl-10 pr-4 py-3 bg-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            
            {/* DNI o Código (CORREGIDO) */}
            <div className="relative">
              <FaIdCard className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input 
                type="text" 
                name="dni" // <--- Corregido
                placeholder="DNI o Código de Estudiante"
                value={formData.dni} // <--- Corregido
                onChange={handleChange} 
                required
                className="w-full pl-10 pr-4 py-3 bg-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            {/* Subir Voucher */}
            <label className="block text-sm font-medium text-gray-300">
              Adjuntar Voucher de Pago
            </label>
            <div className="relative border-2 border-dashed border-gray-600 rounded-lg p-4 text-center hover:border-blue-500 transition-all">
              <FaFileUpload className="mx-auto h-8 w-8 text-gray-400" />
              <span className="mt-2 block text-sm text-gray-300">
                {formData.voucher ? formData.voucher.name : 'Haz clic para subir un archivo'}
              </span>
              <input 
                type="file" name="voucher" accept="image/png, image/jpeg, application/pdf"
                onChange={handleChange} required
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
            </div>
            <button type="submit" className="w-full py-3 bg-green-600 rounded-lg font-semibold hover:bg-green-500 transition-all">
              Finalizar Inscripción
            </button>
          </motion.form>
        );

      case 4: // Paso 4: Éxito
        return (
          <motion.div
            key="step4"
            variants={stepVariants} initial="hidden" animate="visible" exit="exit"
            className="text-center"
          >
            <FaCheckCircle className="mx-auto h-16 w-16 text-green-500" />
            <h2 className="text-2xl font-bold mt-4">¡Inscripción Exitosa!</h2>
            <p className="text-gray-300 mt-2">
              ¡Gracias por registrarte, {formData.fullName}! Te esperamos en el CINCIT.
            </p>
          </motion.div>
        );
      default:
        return null;
    }
  };

  return (
    <motion.div
      initial="initial"
      animate="in"
      exit="out"
      variants={pageVariants}
      transition={pageTransition}
      className="container mx-auto px-6 py-10 mt-25 mb-14"
    >
      <h2 className="text-4xl font-bold text-center mb-10">
        Inscríbete en CINCIT
      </h2>

      {/* --- Contenedor Principal (Grid) --- */}
      <div className="grid lg:grid-cols-2 gap-12">
        
        {/* --- Columna Izquierda: Información --- */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0, transition: { delay: 0.2, duration: 0.5 } }}
          className="space-y-8"
        >
          {/* Sección "Qué incluye" */}
          <div>
            <h3 className="text-2xl font-semibold mb-4">¿Qué incluye tu inscripción?</h3>
            <ul className="space-y-3">
              {includedItems.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.text} className="flex items-center gap-3">
                    <Icon className="text-blue-400 flex-shrink-0" size={20} />
                    <span className="text-gray-300 text-lg">{item.text}</span>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Sección "Método de Pago" */}
          <div>
            <h3 className="text-2xl font-semibold mb-4">Método de Pago</h3>
            <div className="bg-white/10 p-6 rounded-lg">
              <div className="flex items-center gap-3">
                <FaUniversity className="text-blue-400 flex-shrink-0" size={20} />
                <span className="text-lg font-semibold">Pago en Caja (UNAJMA)</span>
              </div>
              <p className="text-gray-300 mt-2 pl-8">
                Acércate a la Caja Sede Administrativa UNAJMA en:
                <br />
                <strong>Jr. Juan Francisco Ramos N° 380 – Andahuaylas.</strong>
                <br />
                <span className="text-sm text-gray-400">(No olvides guardar tu voucher para subirlo al formulario).</span>
              </p>
            </div>
          </div>
        </motion.div>

        {/* --- Columna Derecha: Formulario --- */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0, transition: { delay: 0.4, duration: 0.5 } }}
        >
          <div className="bg-gradient-to-br from-[#1e293b] to-[#0f172a] p-8 rounded-xl shadow-2xl">
            {/* El AnimatePresence maneja la transición entre pasos */}
            <AnimatePresence exitBeforeEnter>
              {renderStep()}
            </AnimatePresence>
          </div>
        </motion.div>

      </div>
    </motion.div>
  );
}

export default Inscribete;