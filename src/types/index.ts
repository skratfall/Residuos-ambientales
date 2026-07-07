// Tipos TypeScript para la aplicación

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface RecyclingPoint {
  id: number;
  name: string;
  address: string;
  phone: string;
  hours: string;
  accepts: string[];
  lat: number;
  lng: number;
}

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
  volunteer: boolean;
}