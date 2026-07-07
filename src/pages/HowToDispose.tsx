import React from 'react';
import { CheckCircle, XCircle, AlertTriangle, RefreshCw, Gift, Recycle } from 'lucide-react';

const HowToDispose: React.FC = () => {
  const steps = [
    {
      number: 1,
      title: "Evalúa el Estado",
      description: "Determina si tu dispositivo aún funciona o puede ser reparado",
      icon: <CheckCircle className="h-8 w-8" />,
      actions: [
        "Revisa si el dispositivo enciende",
        "Identifica problemas menores (pantalla rota, batería agotada)",
        "Consulta el costo de reparación vs. valor del dispositivo"
      ]
    },
    {
      number: 2,
      title: "Considera la Reparación",
      description: "La reparación es la opción más sostenible si es viable",
      icon: <RefreshCw className="h-8 w-8" />,
      actions: [
        "Busca centros de servicio autorizados",
        "Considera talleres independientes confiables",
        "Evalúa tutoriales de reparación DIY para problemas simples"
      ]
    },
    {
      number: 3,
      title: "Reutiliza o Dona",
      description: "Si funciona pero ya no lo necesitas, dáselo a alguien más",
      icon: <Gift className="h-8 w-8" />,
      actions: [
        "Dona a escuelas, organizaciones benéficas o familiares",
        "Vende o intercambia en plataformas confiables",
        "Reutiliza para otros propósitos (servidor casero, marco digital)"
      ]
    },
    {
      number: 4,
      title: "Prepara para Reciclaje",
      description: "Antes de reciclar, asegura tus datos y retira información personal",
      icon: <AlertTriangle className="h-8 w-8" />,
      actions: [
        "Respalda datos importantes",
        "Realiza formateo seguro o destrucción de datos",
        "Retira baterías si es posible"
      ]
    },
    {
      number: 5,
      title: "Recicla Responsablemente",
      description: "Lleva tu dispositivo a un centro de reciclaje certificado",
      icon: <Recycle className="h-8 w-8" />,
      actions: [
        "Busca centros con certificación R2 o e-Stewards",
        "Verifica que no exporten residuos ilegalmente",
        "Obtén certificado de destrucción si contiene datos sensibles"
      ]
    }
  ];

  const dosDonts = {
    dos: [
      "Busca programas de retoma del fabricante",
      "Utiliza centros de reciclaje certificados",
      "Borra todos los datos personales antes de desechar",
      "Separa baterías y accesorios cuando sea posible",
      "Mantén dispositivos en lugares secos hasta el reciclaje",
      "Considera la venta de partes valiosas por separado"
    ],
    donts: [
      "Tirar e-waste en la basura común",
      "Quemar o desmantelar dispositivos tú mismo",
      "Exportar e-waste a países sin regulaciones",
      "Dejar datos personales sin borrar",
      "Mezclar diferentes tipos de residuos electrónicos",
      "Confiar en recicladores sin certificación"
    ]
  };

  const recyclingOptions = [
    {
      title: "Programas del Fabricante",
      description: "Muchas marcas ofrecen programas de retoma con descuentos",
      pros: ["Proceso confiable", "Posibles descuentos", "Gestión responsable"],
      cons: ["Limitado a productos de la marca", "No siempre disponible"]
    },
    {
      title: "Centros de Reciclaje",
      description: "Instalaciones especializadas en manejo de e-waste",
      pros: ["Acepta múltiples tipos", "Certificaciones ambientales", "Proceso transparente"],
      cons: ["Puede tener costo", "Ubicación limitada"]
    },
    {
      title: "Eventos de Recolección",
      description: "Eventos comunitarios organizados periódicamente",
      pros: ["Gratis", "Conveniente", "Impacto comunitario"],
      cons: ["Fechas limitadas", "Tipos de dispositivos restringidos"]
    },
    {
      title: "Retailers y Tiendas",
      description: "Algunas tiendas aceptan dispositivos para reciclaje",
      pros: ["Fácil acceso", "Sin cita previa", "Múltiples ubicaciones"],
      cons: ["Limitado a ciertos productos", "Sin certificación siempre"]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            ¿Qué Hacer con tu E-Waste?
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Una guía paso a paso para manejar responsablemente tus dispositivos electrónicos 
            al final de su vida útil.
          </p>
        </div>

        {/* Steps Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
            Proceso Paso a Paso
          </h2>
          <div className="space-y-8">
            {steps.map((step, index) => (
              <div key={index} className="bg-white rounded-lg shadow-lg p-6 md:p-8">
                <div className="flex items-start">
                  <div className="flex-shrink-0 mr-6">
                    <div className="flex items-center justify-center w-12 h-12 bg-emerald-100 rounded-full text-emerald-600 font-bold text-lg">
                      {step.number}
                    </div>
                  </div>
                  <div className="flex-grow">
                    <div className="flex items-center mb-4">
                      <div className="bg-emerald-100 p-2 rounded-full text-emerald-600 mr-4">
                        {step.icon}
                      </div>
                      <h3 className="text-2xl font-bold text-gray-800">{step.title}</h3>
                    </div>
                    <p className="text-gray-600 text-lg mb-4">{step.description}</p>
                    <ul className="space-y-2">
                      {step.actions.map((action, actionIndex) => (
                        <li key={actionIndex} className="flex items-center text-gray-700">
                          <CheckCircle className="h-5 w-5 text-emerald-500 mr-2 flex-shrink-0" />
                          {action}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Do's and Don'ts */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
            Qué Hacer y Qué No Hacer
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Do's */}
            <div className="bg-emerald-50 rounded-lg p-6 border border-emerald-200">
              <h3 className="text-2xl font-bold text-emerald-800 mb-4 flex items-center">
                <CheckCircle className="h-6 w-6 mr-2" />
                Sí Hacer
              </h3>
              <ul className="space-y-3">
                {dosDonts.dos.map((item, index) => (
                  <li key={index} className="flex items-start text-emerald-700">
                    <CheckCircle className="h-5 w-5 text-emerald-500 mr-2 mt-0.5 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Don'ts */}
            <div className="bg-red-50 rounded-lg p-6 border border-red-200">
              <h3 className="text-2xl font-bold text-red-800 mb-4 flex items-center">
                <XCircle className="h-6 w-6 mr-2" />
                No Hacer
              </h3>
              <ul className="space-y-3">
                {dosDonts.donts.map((item, index) => (
                  <li key={index} className="flex items-start text-red-700">
                    <XCircle className="h-5 w-5 text-red-500 mr-2 mt-0.5 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Recycling Options */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
            Opciones de Reciclaje
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {recyclingOptions.map((option, index) => (
              <div key={index} className="bg-white rounded-lg shadow-lg p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-3">{option.title}</h3>
                <p className="text-gray-600 mb-4">{option.description}</p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold text-emerald-600 mb-2">Ventajas:</h4>
                    <ul className="space-y-1">
                      {option.pros.map((pro, proIndex) => (
                        <li key={proIndex} className="text-sm text-gray-600 flex items-center">
                          <CheckCircle className="h-4 w-4 text-emerald-500 mr-1" />
                          {pro}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-red-600 mb-2">Consideraciones:</h4>
                    <ul className="space-y-1">
                      {option.cons.map((con, conIndex) => (
                        <li key={conIndex} className="text-sm text-gray-600 flex items-center">
                          <AlertTriangle className="h-4 w-4 text-yellow-500 mr-1" />
                          {con}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Emergency Contacts */}
        <section className="bg-blue-50 rounded-lg p-8">
          <h2 className="text-2xl font-bold text-blue-800 mb-4 text-center">
            Información de Emergencia
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg p-4">
              <h3 className="font-bold text-gray-800 mb-2">Derrame de Sustancias Tóxicas</h3>
              <p className="text-sm text-gray-600 mb-2">Si se rompe una pantalla CRT o se derrama mercurio:</p>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Ventila el área inmediatamente</li>
                <li>• Evita el contacto directo</li>
                <li>• Contacta servicios de emergencia: 911</li>
                <li>• No uses aspiradora</li>
              </ul>
            </div>
            <div className="bg-white rounded-lg p-4">
              <h3 className="font-bold text-gray-800 mb-2">Batería Hinchada o Dañada</h3>
              <p className="text-sm text-gray-600 mb-2">Si encuentras una batería hinchada o que gotea:</p>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• No la presiones ni perfores</li>
                <li>• Usa guantes y gafas protectoras</li>
                <li>• Colócala en arena seca</li>
                <li>• Lleva a centro especializado inmediatamente</li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default HowToDispose;