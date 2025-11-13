// src/animations.js

// Esta es una animación simple de "desvanecimiento y deslizamiento"
export const pageVariants = {
  // Estado inicial (fuera de la pantalla, invisible)
  initial: {
    opacity: 0,
    y: 20 // Empieza 20px más abajo
  },
  // Estado de entrada (en pantalla, visible)
  in: {
    opacity: 1,
    y: 0
  },
  // Estado de salida (fuera de pantalla, invisible)
  out: {
    opacity: 0,
    y: -20 // Se va 20px hacia arriba
  }
};

// Transición
export const pageTransition = {
  type: "tween", // Tipo de animación
  ease: "anticipate", // Efecto de "anticipación"
  duration: 0.5 // Medio segundo
};