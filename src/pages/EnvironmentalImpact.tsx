import React from 'react';
import { Trees, Droplets, Wind, Heart, AlertTriangle, Globe } from 'lucide-react';

const EnvironmentalImpact: React.FC = () => {
  const environmentalImpacts = [
    {
      icon: <Droplets className="h-8 w-8" />,
      title: "Contaminación del Agua",
      description: "Los metales pesados y químicos tóxicos se filtran al agua subterránea y superficial, afectando ecosistemas acuáticos.",
      color: "blue"
    },
    {
      icon: <Wind className="h-8 w-8" />,
      title: "Contaminación del Aire",
      description: "La quema informal libera dioxinas, furanos y otros gases tóxicos que contribuyen al calentamiento global.",
      color: "gray"
    },
    {
      icon: <Trees className="h-8 w-8" />,
      title: "Degradación del Suelo",
      description: "Sustancias químicas persistentes alteran la composición del suelo y afectan la biodiversidad.",
      color: "green"
    },
    {
      icon: <Globe className="h-8 w-8" />,
      title: "Agotamiento de Recursos",
      description: "La extracción de materias primas para nuevos dispositivos agota recursos naturales finitos.",
      color: "purple"
    }
  ];

  const healthImpacts = [
    {
      icon: <Heart className="h-6 w-6" />,
      title: "Problemas Respiratorios",
      description: "Partículas tóxicas causan asma, bronquitis y otras enfermedades pulmonares.",
      severity: "Alto"
    },
    {
      icon: <AlertTriangle className="h-6 w-6" />,
      title: "Trastornos Neurológicos",
      description: "El plomo y mercurio afectan el desarrollo cerebral, especialmente en niños.",
      severity: "Crítico"
    },
    {
      icon: <Heart className="h-6 w-6" />,
      title: "Problemas Reproductivos",
      description: "Sustancias químicas interfieren con sistemas hormonales y reproductivos.",
      severity: "Alto"
    },
    {
      icon: <AlertTriangle className="h-6 w-6" />,
      title: "Cáncer",
      description: "Exposición prolongada a sustancias cancerígenas aumenta riesgo de varios tipos de cáncer.",
      severity: "Crítico"
    }
  ];

  const solutions = [
    {
      title: "Reciclaje Responsable",
      description: "Utilizar centros certificados que manejen e-waste de manera segura y ambientalmente responsable.",
      impact: "Reduce 95% de contaminación"
    },
    {
      title: "Economía Circular",
      description: "Promover la reparación, reutilización y refabricación antes del reciclaje.",
      impact: "Extiende vida útil 3-5 años"
    },
    {
      title: "Diseño Sostenible",
      description: "Apoyar productos con diseño modular, materiales no tóxicos y facilidad de reparación.",
      impact: "Reduce impacto 70%"
    }
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      blue: "bg-blue-100 text-blue-600",
      gray: "bg-gray-100 text-gray-600",
      green: "bg-green-100 text-green-600",
      purple: "bg-purple-100 text-purple-600"
    };
    return colors[color as keyof typeof colors] || "bg-emerald-100 text-emerald-600";
  };

  const getSeverityClass = (severity: string) => {
    return severity === 'Crítico' 
      ? 'bg-red-100 text-red-800' 
      : 'bg-orange-100 text-orange-800';
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Impacto Ambiental y en la Salud
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            El manejo inadecuado de residuos electrónicos tiene graves consecuencias 
            para nuestro planeta y nuestra salud. Conoce los riesgos y las soluciones.
          </p>
        </div>

        {/* Environmental Impacts */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
            Impacto en el Medio Ambiente
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {environmentalImpacts.map((impact, index) => (
              <div key={index} className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
                <div className="flex items-start mb-4">
                  <div className={`p-3 rounded-full mr-4 ${getColorClasses(impact.color)}`}>
                    {impact.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">{impact.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{impact.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Health Impacts */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
            Efectos en la Salud Humana
          </h2>
          <div className="bg-red-50 rounded-lg p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {healthImpacts.map((impact, index) => (
                <div key={index} className="bg-white rounded-lg p-6 shadow-md">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center">
                      <div className="bg-red-100 p-2 rounded-full text-red-600 mr-3">
                        {impact.icon}
                      </div>
                      <h3 className="text-lg font-semibold text-gray-800">{impact.title}</h3>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getSeverityClass(impact.severity)}`}>
                      {impact.severity}
                    </span>
                  </div>
                  <p className="text-gray-600 ml-11">{impact.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Statistics Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
            Datos Alarmantes
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-lg p-6 shadow-lg text-center">
              <div className="text-3xl font-bold text-red-600 mb-2">90%</div>
              <p className="text-gray-600">Del e-waste en países desarrollados se exporta ilegalmente</p>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-lg text-center">
              <div className="text-3xl font-bold text-red-600 mb-2">18M</div>
              <p className="text-gray-600">De niños trabajan en sitios de procesamiento informal</p>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-lg text-center">
              <div className="text-3xl font-bold text-red-600 mb-2">1000x</div>
              <p className="text-gray-600">Mayor concentración de plomo en suelos contaminados</p>
            </div>
          </div>
        </section>

        {/* Solutions Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
            Soluciones y Beneficios
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {solutions.map((solution, index) => (
              <div key={index} className="bg-emerald-50 rounded-lg p-6 border border-emerald-200">
                <h3 className="text-xl font-semibold text-emerald-800 mb-3">{solution.title}</h3>
                <p className="text-gray-700 mb-4">{solution.description}</p>
                <div className="bg-emerald-600 text-white px-3 py-1 rounded-full text-sm font-medium inline-block">
                  {solution.impact}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Call to Action */}
        <section className="bg-gradient-to-r from-emerald-600 to-emerald-700 rounded-lg p-8 text-white text-center">
          <h2 className="text-3xl font-bold mb-4">¡Actúa Ahora!</h2>
          <p className="text-xl mb-6 opacity-90">
            Cada acción cuenta. Tu decisión de reciclar responsablemente puede prevenir 
            toneladas de contaminación y proteger la salud de las comunidades.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="/como-reciclar" 
              className="bg-white text-emerald-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Aprende Cómo Reciclar
            </a>
            <a 
              href="/puntos-reciclaje" 
              className="border border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-emerald-600 transition-colors"
            >
              Encuentra Puntos de Reciclaje
            </a>
          </div>
        </section>
      </div>
    </div>
  );
};

export default EnvironmentalImpact;