import { QuizQuestion } from '../types';

// Datos del quiz educativo sobre e-waste
export const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: "¿Cuál de los siguientes NO es considerado residuo electrónico?",
    options: [
      "Teléfono móvil viejo",
      "Batería de coche",
      "Computadora portátil",
      "Cargador de teléfono"
    ],
    correctAnswer: 1,
    explanation: "Las baterías de coche son residuos peligrosos pero no electrónicos. Los residuos electrónicos son dispositivos que funcionan con electricidad o baterías."
  },
  {
    id: 2,
    question: "¿Cuántos años puede tardar un teléfono móvil en descomponerse en un vertedero?",
    options: [
      "5-10 años",
      "50-100 años",
      "500-1000 años",
      "Nunca se descompone completamente"
    ],
    correctAnswer: 2,
    explanation: "Los teléfonos móviles pueden tardar entre 500-1000 años en descomponerse debido a los metales y plásticos que contienen."
  },
  {
    id: 3,
    question: "¿Qué metal precioso se puede recuperar del reciclaje de e-waste?",
    options: [
      "Hierro",
      "Aluminio",
      "Oro",
      "Zinc"
    ],
    correctAnswer: 2,
    explanation: "El oro se usa en circuitos electrónicos por su resistencia a la corrosión. Una tonelada de teléfonos móviles contiene más oro que una tonelada de mineral de oro."
  },
  {
    id: 4,
    question: "¿Cuál es la primera opción recomendada antes de desechar un dispositivo electrónico?",
    options: [
      "Tirarlo a la basura",
      "Repararlo o reutilizarlo",
      "Venderlo inmediatamente",
      "Guardarlo en casa"
    ],
    correctAnswer: 1,
    explanation: "La jerarquía de residuos prioriza: Reducir, Reutilizar, Reciclar. Reparar o reutilizar extiende la vida útil del dispositivo."
  },
  {
    id: 5,
    question: "¿Qué porcentaje del e-waste mundial se recicla adecuadamente?",
    options: [
      "Menos del 25%",
      "50%",
      "75%",
      "90%"
    ],
    correctAnswer: 0,
    explanation: "Solo alrededor del 20% del e-waste mundial se recicla formalmente. El resto termina en vertederos o se procesa de manera informal."
  }
];