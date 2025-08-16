import React from 'react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-gray-100 py-6 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <p className="text-gray-600 text-sm">
              &copy; {currentYear} Sistema AccessNFC. Todos los derechos reservados.
            </p>
          </div>
          <div className="flex space-x-6">
            <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors">
              Términos
            </a>
            <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors">
              Privacidad
            </a>
            <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors">
              Ayuda
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;