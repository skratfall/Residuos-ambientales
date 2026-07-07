import { RecyclingPoint } from '../types';

// Puntos de reciclaje simulados para diferentes ciudades
export const recyclingPoints: RecyclingPoint[] = [
  {
    id: 1,
    name: "EcoTech Reciclaje",
    address: "Av. Insurgentes Sur 123, CDMX",
    phone: "+52 55 1234-5678",
    hours: "Lunes a Viernes: 9:00 - 18:00",
    accepts: ["Computadoras", "Teléfonos", "Tablets", "Televisores"],
    lat: 19.4326,
    lng: -99.1332
  },
  {
    id: 2,
    name: "Centro Verde Electrónicos",
    address: "Calle Reforma 456, Guadalajara",
    phone: "+52 33 9876-5432",
    hours: "Lunes a Sábado: 8:00 - 17:00",
    accepts: ["Electrodomésticos", "Baterías", "Cables", "Componentes"],
    lat: 20.6597,
    lng: -103.3496
  },
  {
    id: 3,
    name: "Recicladora Digital",
    address: "Av. Universidad 789, Monterrey",
    phone: "+52 81 5555-1234",
    hours: "Martes a Domingo: 10:00 - 19:00",
    accepts: ["Smartphones", "Laptops", "Consolas", "Impresoras"],
    lat: 25.6866,
    lng: -100.3161
  },
  {
    id: 4,
    name: "EcoDispose",
    address: "Blvd. Kukulcán 321, Cancún",
    phone: "+52 998 123-4567",
    hours: "Lunes a Viernes: 9:00 - 16:00",
    accepts: ["Todo tipo de e-waste", "Pilas", "Cargadores"],
    lat: 21.1619,
    lng: -86.8515
  }
];