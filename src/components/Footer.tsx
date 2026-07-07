import React from 'react';
import { Camera, Mail, MapPin, MessageCircle, Phone, Share2 } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-800 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About Section */}
          <div>
            <h3 className="text-lg font-semibold mb-4">EcoTech</h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              Educando sobre el manejo responsable de residuos electrónicos para un futuro más sostenible.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Enlaces Rápidos</h3>
            <ul className="space-y-2">
              <li><a href="/que-es-ewaste" className="text-gray-300 hover:text-emerald-400 transition-colors text-sm">¿Qué es e-waste?</a></li>
              <li><a href="/impacto" className="text-gray-300 hover:text-emerald-400 transition-colors text-sm">Impacto Ambiental</a></li>
              <li><a href="/como-reciclar" className="text-gray-300 hover:text-emerald-400 transition-colors text-sm">Cómo Reciclar</a></li>
              <li><a href="/quiz" className="text-gray-300 hover:text-emerald-400 transition-colors text-sm">Quiz Educativo</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contacto</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-emerald-400" />
                <span className="text-gray-300 text-sm">info@ecotech.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-emerald-400" />
                <span className="text-gray-300 text-sm">+52 55 1234-5678</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-emerald-400" />
                <span className="text-gray-300 text-sm">México, CDMX</span>
              </div>
            </div>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Síguenos</h3>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-emerald-400 transition-colors">
                <Share2 className="h-6 w-6" />
              </a>
              <a href="#" className="text-gray-300 hover:text-emerald-400 transition-colors">
                <MessageCircle className="h-6 w-6" />
              </a>
              <a href="#" className="text-gray-300 hover:text-emerald-400 transition-colors">
                <Camera className="h-6 w-6" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-300 text-sm">
              © 2025 EcoTech. Todos los derechos reservados.
            </p>
            <div className="flex space-x-4 mt-4 md:mt-0">
              <a href="#" className="text-gray-300 hover:text-emerald-400 text-sm transition-colors">Política de Privacidad</a>
              <a href="#" className="text-gray-300 hover:text-emerald-400 text-sm transition-colors">Términos de Uso</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
