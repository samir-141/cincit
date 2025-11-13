// src/components/Hero.jsx

// Importa los íconos de redes sociales
// src/components/Hero.jsx
// src/components/Hero.jsx

import { FaFacebook, FaTiktok, FaMapMarkerAlt } from 'react-icons/fa';
// ...
// ...
// Importa la imagen del robot que guardaste
import robotImage from '../assets/robot.webp'; 

function Hero() {
  return (
    // 'container mx-auto': Centra el contenido
    // 'px-6': Padding horizontal
    // 'grid grid-cols-2': Divide la sección en 2 columnas
    // 'items-center': Centra verticalmente los items
    // 'mt-10 md:mt-20': Margen superior (más grande en pantallas medianas)
    <div className="container h-screen mx-auto px-6 grid md:grid-cols-2 items-center gap-8 mt-10 md:mt-20">
      
      {/* Columna Izquierda: Texto */}
      <div className="flex flex-col gap-4 text-left">
        {/* Texto superior (Fechas) */}
        <span className="px-4 py-1 bg-blue-500/20 text-blue-300 rounded-full w-fit">
          del 10 al 13 de noviembre del 2026
        </span>

        {/* Título Principal */}
        <h2 className="text-6xl font-extrabold text-white drop-shadow-lg">
          ¡INSCRIBETE YA!
        </h2>
        
        {/* Ubicación */}
        <div className="flex items-center gap-2 text-gray-400 mt-2">
          <FaMapMarkerAlt />
          <span>Andahuaylas, Apurimac, Perú</span>
        </div>

        {/* Iconos Sociales */}
        <div className="flex gap-4 mt-4">
          <a href="https://www.facebook.com/CINCIT25" className="text-gray-400 hover:text-white transition-all">
            <FaFacebook size={24} />
          </a>
          <a href="https://www.tiktok.com/@cincit.unajma" className="text-gray-400 hover:text-white transition-all">
            <FaTiktok size={24} />
          </a>
        </div>
      </div>

      {/* Columna Derecha: Imagen del Robot */}
      <div className="flex justify-center items-center">
        {/* 'w-full max-w-md': Ancho completo hasta un máximo */}
        {/* 'animate-pulse': (Opcional) Un efecto sutil de pulso */}
        <img 
          src={robotImage} 
          alt="Robot CINCIT" 
          className="w-full max-w-md animate-pulse" 
        />
      </div>
    </div>
  );
}

export default Hero;