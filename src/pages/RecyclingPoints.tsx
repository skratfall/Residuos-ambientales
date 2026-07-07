import React, { useState } from 'react';
import { MapPin, Phone, Clock, CheckCircle, Search, Filter } from 'lucide-react';
import { recyclingPoints } from '../data/recyclingPoints';
import { RecyclingPoint } from '../types';

const RecyclingPoints: React.FC = () => {
  const [selectedPoint, setSelectedPoint] = useState<RecyclingPoint | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');

  const filteredPoints = recyclingPoints.filter(point => {
    const matchesSearch = point.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         point.address.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterType === 'all' || 
                         point.accepts.some(item => item.toLowerCase().includes(filterType.toLowerCase()));
    return matchesSearch && matchesFilter;
  });

  const acceptsTypes = ['Computadoras', 'Teléfonos', 'Tablets', 'Televisores', 'Electrodomésticos', 'Baterías'];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Puntos de Reciclaje
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Encuentra centros de reciclaje certificados cerca de ti para disponer 
            responsablemente de tus residuos electrónicos.
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Buscar por nombre o ubicación..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <select
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 appearance-none bg-white"
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
              >
                <option value="all">Todos los tipos</option>
                {acceptsTypes.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Map Section */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Mapa Interactivo</h2>
            <div className="bg-gray-200 h-96 rounded-lg flex items-center justify-center relative overflow-hidden">
              {/* Simulated Map */}
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-100 to-emerald-200">
                {/* Map Markers */}
                {filteredPoints.map((point, index) => (
                  <div
                    key={point.id}
                    className={`absolute w-8 h-8 bg-emerald-600 rounded-full border-2 border-white shadow-lg cursor-pointer transform -translate-x-1/2 -translate-y-1/2 hover:scale-110 transition-transform ${
                      selectedPoint?.id === point.id ? 'ring-4 ring-emerald-300' : ''
                    }`}
                    style={{
                      left: `${20 + (index * 15)}%`,
                      top: `${30 + (index * 10)}%`
                    }}
                    onClick={() => setSelectedPoint(point)}
                  >
                    <MapPin className="h-4 w-4 text-white absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
                  </div>
                ))}
              </div>
              <div className="text-gray-600 z-10">
                <MapPin className="h-16 w-16 mx-auto mb-2" />
                <p className="text-lg font-semibold">Mapa de Puntos de Reciclaje</p>
                <p className="text-sm">Haz clic en los marcadores para ver detalles</p>
              </div>
            </div>
            
            {selectedPoint && (
              <div className="mt-4 p-4 bg-emerald-50 rounded-lg border border-emerald-200">
                <h3 className="font-bold text-emerald-800">{selectedPoint.name}</h3>
                <p className="text-sm text-gray-600 mt-1">{selectedPoint.address}</p>
                <p className="text-sm text-gray-600">{selectedPoint.phone}</p>
              </div>
            )}
          </div>

          {/* Points List */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800">
              Centros Disponibles ({filteredPoints.length})
            </h2>
            {filteredPoints.map((point) => (
              <div
                key={point.id}
                className={`bg-white rounded-lg shadow-lg p-6 cursor-pointer transition-all hover:shadow-xl ${
                  selectedPoint?.id === point.id ? 'ring-2 ring-emerald-500' : ''
                }`}
                onClick={() => setSelectedPoint(point)}
              >
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-xl font-bold text-gray-800">{point.name}</h3>
                  <div className="bg-emerald-100 p-2 rounded-full">
                    <MapPin className="h-5 w-5 text-emerald-600" />
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-start">
                    <MapPin className="h-5 w-5 text-gray-400 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-600">{point.address}</span>
                  </div>
                  
                  <div className="flex items-center">
                    <Phone className="h-5 w-5 text-gray-400 mr-3 flex-shrink-0" />
                    <span className="text-gray-600">{point.phone}</span>
                  </div>
                  
                  <div className="flex items-center">
                    <Clock className="h-5 w-5 text-gray-400 mr-3 flex-shrink-0" />
                    <span className="text-gray-600">{point.hours}</span>
                  </div>
                </div>

                <div className="mt-4">
                  <h4 className="font-semibold text-gray-800 mb-2">Acepta:</h4>
                  <div className="flex flex-wrap gap-2">
                    {point.accepts.map((item, index) => (
                      <span
                        key={index}
                        className="inline-flex items-center px-3 py-1 bg-emerald-100 text-emerald-800 text-sm rounded-full"
                      >
                        <CheckCircle className="h-3 w-3 mr-1" />
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-4 flex space-x-3">
                  <button className="bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-emerald-700 transition-colors">
                    Obtener Direcciones
                  </button>
                  <button className="border border-emerald-600 text-emerald-600 px-4 py-2 rounded-lg text-sm font-medium hover:bg-emerald-600 hover:text-white transition-colors">
                    Llamar
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Additional Information */}
        <div className="mt-12 bg-blue-50 rounded-lg p-8">
          <h2 className="text-2xl font-bold text-blue-800 mb-4">Información Adicional</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-bold text-gray-800 mb-3">Antes de Visitar</h3>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-blue-500 mr-2 mt-0.5 flex-shrink-0" />
                  Verifica horarios y disponibilidad
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-blue-500 mr-2 mt-0.5 flex-shrink-0" />
                  Borra todos los datos personales
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-blue-500 mr-2 mt-0.5 flex-shrink-0" />
                  Separa baterías si es posible
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-blue-500 mr-2 mt-0.5 flex-shrink-0" />
                  Lleva identificación oficial
                </li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-bold text-gray-800 mb-3">Qué Esperar</h3>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-blue-500 mr-2 mt-0.5 flex-shrink-0" />
                  Proceso de registro y verificación
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-blue-500 mr-2 mt-0.5 flex-shrink-0" />
                  Clasificación de dispositivos
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-blue-500 mr-2 mt-0.5 flex-shrink-0" />
                  Certificado de reciclaje (opcional)
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-blue-500 mr-2 mt-0.5 flex-shrink-0" />
                  Información sobre el proceso de reciclaje
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecyclingPoints;