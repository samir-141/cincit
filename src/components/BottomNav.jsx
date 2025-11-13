// src/components/BottomNav.jsx

import { FaHome, FaChalkboardTeacher, FaUsers, FaEdit } from 'react-icons/fa';

// 1. Definimos los items de navegación como un array (más limpio)
const navItems = [
  { id: 'inicio', label: 'Inicio', icon: FaHome },
  { id: 'ponentes', label: 'Ponentes', icon: FaChalkboardTeacher },
  { id: 'nosotros', label: 'Nosotros', icon: FaUsers },
  { id: 'inscribete', label: 'Inscríbete', icon: FaEdit }
];

// 2. Aceptamos 'activePage' y 'setActivePage' como props
function BottomNav({ activePage, setActivePage }) {
  return (
    <nav className="fixed bottom-4 left-1/2 -translate-x-1/2 bg-white/10 backdrop-blur-lg rounded-full p-2 shadow-lg z-50">
      <ul className="flex items-center gap-2">
        
        {/* 3. Mapeamos el array para crear los botones */}
        {navItems.map((item) => {
          const isActive = activePage === item.id;
          const Icon = item.icon; // Componente de ícono

          return (
            <li key={item.id}>
              <button
                // 4. onClick, llamamos a la función del 'padre' (App.jsx)
                onClick={() => setActivePage(item.id)}
                className={`flex flex-col items-center justify-center w-16 h-12 rounded-full transition-all duration-300
                  ${isActive 
                    ? 'bg-blue-600 text-white' 
                    : 'text-gray-300 hover:text-white'
                  }
                `}
              >
                <Icon size={18} />
                <span className={`text-xs ${isActive ? 'font-medium' : 'font-light'}`}>
                  {item.label}
                </span>
              </button>
            </li>
          );
        })}

      </ul>
    </nav>
  );
}

export default BottomNav;