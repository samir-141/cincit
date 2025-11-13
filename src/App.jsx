// src/App.jsx
import './app.css';
// src/App.jsx
// src/App.jsx

import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import Header from './components/Header';
import BottomNav from './components/BottomNav';
import Inicio from './pages/Inicio';
import Ponentes from './pages/Ponentes';
import Nosotros from './pages/Nosotros';
import Inscribete from './pages/Inscribete';

function App() {
  const [activePage, setActivePage] = useState('inicio');

  const renderPage = () => {
    switch (activePage) {
      case 'inicio':
        return <Inicio key="inicio" />;
      case 'ponentes':
        return <Ponentes key="ponentes" />;
      
      case 'nosotros':
        // 1. AÑADE LA PROP AQUÍ
        return <Nosotros key="nosotros" setActivePage={setActivePage} />;
      case 'inscribete':
        return <Inscribete key="inscribete" />;
      default:
        return <Inicio key="inicio" />;
    }
  };

  return (
    <main className="relative min-h-screen bg-gradient-to-br from-[#0f172a] to-[#0b1120] text-white overflow-hidden">
      
      
{/* 1. AÑADE LA PROP AQUÍ */}
      <Header setActivePage={setActivePage} />

      <AnimatePresence exitBeforeEnter>
        {renderPage()}
      </AnimatePresence>

      <BottomNav 
        activePage={activePage} 
        setActivePage={setActivePage} 
      />


     

      
      <div className="absolute top-20 right-40 w-16 h-16 bg-blue-500 rounded-full opacity-30 blur-2xl"></div>
      <div className="absolute bottom-40 left-20 w-24 h-24 bg-indigo-600 rounded-full opacity-30 blur-3xl"></div>
    </main>
  );
}

export default App;