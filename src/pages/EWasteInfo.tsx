import React from 'react';
import { Smartphone, Monitor, Gamepad2, Printer, Battery, Headphones } from 'lucide-react';

const EWasteInfo: React.FC = () => {
  const eWasteExamples = [
    {
      icon: <Smartphone className="h-8 w-8" />,
      title: "Teléfonos Móviles",
      description: "Smartphones, teléfonos básicos, tablets y sus accesorios."
    },
    {
      icon: <Monitor className="h-8 w-8" />,
      title: "Computadoras",
      description: "PCs de escritorio, laptops, monitores y periféricos."
    },
    {
      icon: <Gamepad2 className="h-8 w-8" />,
      title: "Entretenimiento",
      description: "Consolas de videojuegos, televisores, equipos de audio."
    },
    {
      icon: <Printer className="h-8 w-8" />,
      title: "Electrodomésticos",
      description: "Microondas, aspiradoras, lavadoras, refrigeradores."
    },
    {
      icon: <Battery className="h-8 w-8" />,
      title: "Baterías",
      description: "Baterías de dispositivos, pilas recargables y desechables."
    },
    {
      icon: <Headphones className="h-8 w-8" />,
      title: "Accesorios",
      description: "Cables, cargadores, auriculares, teclados, ratones."
    }
  ];

  const risks = [
    {
      title: "Metales Pesados",
      description: "Plomo, mercurio y cadmio pueden contaminar suelos y agua subterránea.",
      severity: "Alto"
    },
    {
      title: "Sustancias Tóxicas",
      description: "Retardantes de llama y otros químicos pueden afectar la salud humana.",
      severity: "Alto"
    },
    {
      title: "Pérdida de Recursos",
      description: "Desperdicio de materiales valiosos como oro, plata y elementos raros.",
      severity: "Medio"
    },
    {
      title: "Contaminación del Aire",
      description: "La quema informal libera gases tóxicos y partículas peligrosas.",
      severity: "Alto"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            ¿Qué son los Residuos Electrónicos?
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Los residuos electrónicos o "e-waste" son todos aquellos dispositivos eléctricos 
            y electrónicos que han llegado al final de su vida útil o han sido descartados.
          </p>
        </div>

        {/* Definition Section */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Definición y Alcance</h2>
          <div className="prose max-w-none">
            <p className="text-gray-600 text-lg leading-relaxed mb-4">
              El término "residuos electrónicos" abarca una amplia gama de productos que contienen 
              componentes eléctricos o electrónicos. Esto incluye desde pequeños dispositivos como 
              teléfonos móviles hasta grandes electrodomésticos como refrigeradores.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed">
              Según la Unión Internacional de Telecomunicaciones (UIT), cualquier equipo o componente 
              eléctrico que funcione con corriente eléctrica o campos electromagnéticos, así como 
              equipos para generar, transferir y medir estas corrientes y campos, se considera e-waste 
              cuando se descarta.
            </p>
          </div>
        </div>

        {/* Examples Grid */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-8 text-center">
            Ejemplos Comunes de E-Waste
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {eWasteExamples.map((item, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-center mb-4">
                  <div className="bg-emerald-100 p-3 rounded-full text-emerald-600 mr-4">
                    {item.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-gray-800">{item.title}</h3>
                </div>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Risks Section */}
        <div className="bg-red-50 rounded-lg p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-8 text-center">
            Riesgos del Manejo Inadecuado
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {risks.map((risk, index) => (
              <div key={index} className="bg-white rounded-lg p-6 shadow-md">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-lg font-semibold text-gray-800">{risk.title}</h3>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    risk.severity === 'Alto' 
                      ? 'bg-red-100 text-red-800' 
                      : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    Riesgo {risk.severity}
                  </span>
                </div>
                <p className="text-gray-600">{risk.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Fun Facts */}
        <div className="mt-12 bg-emerald-50 rounded-lg p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
            Datos Interesantes
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg p-6 shadow-md">
              <h3 className="text-xl font-bold text-emerald-600 mb-2">7.3 kg</h3>
              <p className="text-gray-600">Es la cantidad promedio de e-waste que genera cada persona al año a nivel mundial.</p>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-md">
              <h3 className="text-xl font-bold text-emerald-600 mb-2">40x más oro</h3>
              <p className="text-gray-600">Una tonelada de teléfonos móviles contiene 40 veces más oro que una tonelada de mineral de oro.</p>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-md">
              <h3 className="text-xl font-bold text-emerald-600 mb-2">5.16 billones USD</h3>
              <p className="text-gray-600">Es el valor estimado de los materiales recuperables en el e-waste generado anualmente.</p>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-md">
              <h3 className="text-xl font-bold text-emerald-600 mb-2">80%</h3>
              <p className="text-gray-600">Del e-waste mundial termina en vertederos o se procesa de manera informal en países en desarrollo.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EWasteInfo;