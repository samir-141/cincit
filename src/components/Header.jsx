// src/components/Header.jsx

import { FaInfoCircle, FaMapMarkerAlt } from 'react-icons/fa';

// 1. Aceptamos 'setActivePage' como prop
function Header({ setActivePage }) {

  /**
   * Función para navegar a una sección con scroll
   * @param {string} page - La página a la que navegar (ej. 'inicio')
   * @param {string} sectionId - El ID del elemento al que hacer scroll
   */
  const handleScrollClick = (page, sectionId) => {
    // 1. Cambia a la página correcta (ej. 'inicio')
    setActivePage(page);

    // 2. Espera un momento a que React renderice la página
    setTimeout(() => {
      const section = document.getElementById(sectionId);
      if (section) {
        // 3. Haz scroll suave hacia la sección
        section.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100); // 100ms es suficiente para la transición
  };

  return (
<header className="bg-gradient-to-br from-[#0f172a] to-[#0b1120] w-full p-6 flex justify-between items-center fixed top-0 left-0  z-50">
      
      {/* Título CINCIT (lo hacemos clickeable para ir a inicio) */}
      <button 
        onClick={() => setActivePage('inicio')}
        className="text-4xl font-bold tracking-wider text-white"
      >
        CINCIT
      </button>

      {/* Botones de Información */}
      <div className="flex gap-3">
        
        {/* Botón "¿Qué es CINCIT?" */}
        <button 
          // 2. onClick simple: solo cambia de página
          onClick={() => setActivePage('nosotros')}
          className="flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm text-gray-200 hover:bg-white/20 transition-all"
        >
          <FaInfoCircle />
          <span>¿Qué es CINCIT?</span>
        </button>

        {/* Botón "¿Cómo llegar?" */}
        <button 
          // 3. onClick avanzado: usa nuestra función de scroll
          onClick={() => handleScrollClick('inicio', 'como-llegar-seccion')}
          className="flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm text-gray-200 hover:bg-white/20 transition-all"
        >
          <FaMapMarkerAlt />
          <span>Cómo llegar</span>
        </button>
      </div>
    </header>
  );
}

export default Header;