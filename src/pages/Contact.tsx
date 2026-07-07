import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Users, Heart, CheckCircle } from 'lucide-react';
import { ContactFormData } from '../types';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    message: '',
    volunteer: false
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simular envío del formulario
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', message: '', volunteer: false });
    }, 3000);
  };

  const contactInfo = [
    {
      icon: <Mail className="h-6 w-6" />,
      title: "Correo Electrónico",
      content: "info@ecotech.com",
      description: "Te respondemos en menos de 24 horas"
    },
    {
      icon: <Phone className="h-6 w-6" />,
      title: "Teléfono",
      content: "+57 55 1234-5678",
      description: "Lunes a Viernes, 9:00 - 18:00"
    },
    {
      icon: <MapPin className="h-6 w-6" />,
      title: "Dirección",
      content: "Av. Insurgentes Sur 123, CDMX",
      description: "Oficinas principales"
    }
  ];

  const volunteerOpportunities = [
    {
      icon: <Users className="h-6 w-6" />,
      title: "Educador Comunitario",
      description: "Ayuda a educar a tu comunidad sobre el manejo responsable de e-waste"
    },
    {
      icon: <Heart className="h-6 w-6" />,
      title: "Organizador de Eventos",
      description: "Organiza eventos de recolección de e-waste en tu área local"
    },
    {
      icon: <CheckCircle className="h-6 w-6" />,
      title: "Verificador de Centros",
      description: "Ayuda a verificar y evaluar centros de reciclaje locales"
    }
  ];

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gray-50 py-12 flex items-center justify-center">
        <div className="max-w-md mx-auto bg-white rounded-lg shadow-lg p-8 text-center">
          <CheckCircle className="h-16 w-16 text-emerald-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-800 mb-2">¡Mensaje Enviado!</h2>
          <p className="text-gray-600 mb-4">
            Gracias por tu interés. Te contactaremos pronto.
          </p>
          {formData.volunteer && (
            <p className="text-emerald-600 font-medium">
              ¡Especialmente por tu interés en ser voluntario!
            </p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Contacto y Participación
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Únete a nuestra misión de crear un mundo más sostenible. 
            Contáctanos o conviértete en voluntario para hacer la diferencia.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Información de Contacto</h2>
            <div className="space-y-6 mb-8">
              {contactInfo.map((info, index) => (
                <div key={index} className="flex items-start bg-white rounded-lg p-6 shadow-md">
                  <div className="bg-emerald-100 p-3 rounded-full text-emerald-600 mr-4">
                    {info.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800 mb-1">{info.title}</h3>
                    <p className="text-lg text-emerald-600 font-medium mb-1">{info.content}</p>
                    <p className="text-sm text-gray-500">{info.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Volunteer Opportunities */}
            <h3 className="text-xl font-bold text-gray-800 mb-4">Oportunidades de Voluntariado</h3>
            <div className="space-y-4">
              {volunteerOpportunities.map((opportunity, index) => (
                <div key={index} className="bg-white rounded-lg p-4 shadow-md">
                  <div className="flex items-start">
                    <div className="bg-blue-100 p-2 rounded-full text-blue-600 mr-3 mt-1">
                      {opportunity.icon}
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-800 mb-1">{opportunity.title}</h4>
                      <p className="text-sm text-gray-600">{opportunity.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <div className="bg-white rounded-lg shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Envíanos un Mensaje</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Nombre Completo *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
                    placeholder="Tu nombre completo"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Correo Electrónico *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
                    placeholder="tu@email.com"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Mensaje *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors resize-none"
                    placeholder="Cuéntanos cómo podemos ayudarte o cómo te gustaría participar..."
                  />
                </div>

                <div className="flex items-start">
                  <input
                    type="checkbox"
                    id="volunteer"
                    name="volunteer"
                    checked={formData.volunteer}
                    onChange={handleChange}
                    className="h-5 w-5 text-emerald-600 focus:ring-emerald-500 border-gray-300 rounded mt-1"
                  />
                  <label htmlFor="volunteer" className="ml-3 text-sm text-gray-700">
                    Estoy interesado/a en ser voluntario y contribuir activamente 
                    a la misión de EcoTech
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full py-3 px-6 rounded-lg font-semibold transition-colors flex items-center justify-center ${
                    isSubmitting
                      ? 'bg-gray-400 cursor-not-allowed text-white'
                      : 'bg-emerald-600 hover:bg-emerald-700 text-white'
                  }`}
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full mr-2"></div>
                      Enviando...
                    </>
                  ) : (
                    <>
                      <Send className="h-5 w-5 mr-2" />
                      Enviar Mensaje
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* FAQ Section */}
            <div className="mt-8 bg-blue-50 rounded-lg p-6">
              <h3 className="text-lg font-bold text-blue-800 mb-4">Preguntas Frecuentes</h3>
              <div className="space-y-3">
                <div>
                  <h4 className="font-medium text-blue-700">¿Cómo puedo ser voluntario?</h4>
                  <p className="text-sm text-blue-600">Marca la casilla de voluntario en el formulario y te contactaremos con más información.</p>
                </div>
                <div>
                  <h4 className="font-medium text-blue-700">¿Organizan eventos de recolección?</h4>
                  <p className="text-sm text-blue-600">Sí, organizamos eventos mensuales. Suscríbete para recibir notificaciones.</p>
                </div>
                <div>
                  <h4 className="font-medium text-blue-700">¿Puedo proponer un centro de reciclaje?</h4>
                  <p className="text-sm text-blue-600">¡Por supuesto! Envíanos la información y lo evaluaremos para incluirlo.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;