import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Recycle, Heart, Users } from 'lucide-react';

const Home: React.FC = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-emerald-50 to-emerald-100 py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-800 mb-6">
            Manejo Responsable de
            <span className="text-emerald-600 block">Residuos Electrónicos</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
            Aprende cómo dar una segunda vida a tus dispositivos electrónicos y contribuir 
            a un planeta más limpio y saludable para las futuras generaciones.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/que-es-ewaste" 
              className="bg-emerald-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-emerald-700 transition-colors inline-flex items-center justify-center"
            >
              Comenzar a Aprender
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <Link 
              to="/quiz" 
              className="border border-emerald-600 text-emerald-600 px-8 py-3 rounded-lg font-semibold hover:bg-emerald-600 hover:text-white transition-colors"
            >
              Probar mis Conocimientos
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-emerald-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Recycle className="h-8 w-8 text-emerald-600" />
              </div>
              <h3 className="text-3xl font-bold text-gray-800 mb-2">50M</h3>
              <p className="text-gray-600">Toneladas de e-waste generadas anualmente a nivel mundial</p>
            </div>
            <div className="text-center">
              <div className="bg-emerald-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="h-8 w-8 text-emerald-600" />
              </div>
              <h3 className="text-3xl font-bold text-gray-800 mb-2">20%</h3>
              <p className="text-gray-600">Del e-waste se recicla de manera adecuada</p>
            </div>
            <div className="text-center">
              <div className="bg-emerald-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-emerald-600" />
              </div>
              <h3 className="text-3xl font-bold text-gray-800 mb-2">Tú</h3>
              <p className="text-gray-600">Puedes hacer la diferencia con tus acciones</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-16 bg-emerald-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">¿Listo para hacer la diferencia?</h2>
          <p className="text-xl mb-8 opacity-90">
            Cada dispositivo reciclado correctamente es un paso hacia un futuro más sostenible.
          </p>
          <Link 
            to="/puntos-reciclaje" 
            className="bg-white text-emerald-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors inline-flex items-center"
          >
            Encontrar Puntos de Reciclaje
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;