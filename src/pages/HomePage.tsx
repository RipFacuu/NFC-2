import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, UserPlus, Smartphone, QrCode } from 'lucide-react';
import Layout from '../components/layout/Layout';
import Button from '../components/common/Button';

const HomePage: React.FC = () => {
  const navigate = useNavigate();
  
  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Sistema de Control de Acceso NFC
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Registre participantes, genere identificaciones digitales únicas y controle el acceso a sus eventos con tecnología NFC.
          </p>
          <div className="mt-8">
            <Button 
              onClick={() => navigate('/register')}
              className="text-lg py-3 px-8"
            >
              Registrar Nuevo Participante
            </Button>
          </div>
        </div>
        
        {/* Features section */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
            <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
              <UserPlus className="h-6 w-6 text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Registro Fácil</h3>
            <p className="text-gray-600">
              Registre rápidamente participantes con su información personal y fotos.
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
            <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
              <QrCode className="h-6 w-6 text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">IDs Únicos</h3>
            <p className="text-gray-600">
              Genere URLs únicas para cada participante que pueden escribirse en chips NFC.
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
            <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
              <Smartphone className="h-6 w-6 text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Verificación Móvil</h3>
            <p className="text-gray-600">
              Escanee chips NFC con cualquier smartphone para verificar instantáneamente la información del participante.
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
            <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
              <Shield className="h-6 w-6 text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Acceso Seguro</h3>
            <p className="text-gray-600">
              Controle y monitoree el acceso a eventos con verificación de ID digital.
            </p>
          </div>
        </div>
        
        {/* How it works */}
        <div className="bg-white rounded-xl shadow-md p-8 mb-16">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">Cómo Funciona</h2>
          
          <div className="flex flex-col md:flex-row gap-6">
            <div className="flex-1">
              <div className="bg-blue-100 w-10 h-10 rounded-full flex items-center justify-center mb-4">
                <span className="font-bold text-blue-600">1</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">Registre Participantes</h3>
              <p className="text-gray-600">
                Ingrese los datos del participante incluyendo nombre, DNI, fecha de nacimiento, escuela y una foto.
              </p>
            </div>
            
            <div className="flex-1">
              <div className="bg-blue-100 w-10 h-10 rounded-full flex items-center justify-center mb-4">
                <span className="font-bold text-blue-600">2</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">Escriba en Chips NFC</h3>
              <p className="text-gray-600">
                Use un dispositivo Android para escribir la URL única generada en chips o tarjetas NFC.
              </p>
            </div>
            
            <div className="flex-1">
              <div className="bg-blue-100 w-10 h-10 rounded-full flex items-center justify-center mb-4">
                <span className="font-bold text-blue-600">3</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">Verifique en Eventos</h3>
              <p className="text-gray-600">
                Escanee el chip NFC con cualquier smartphone para mostrar instantáneamente el ID digital del participante.
              </p>
            </div>
          </div>
        </div>
        
        {/* CTA */}
        <div className="text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">¿Listo para comenzar?</h2>
          <p className="text-lg text-gray-600 mb-6">
            Comience a registrar participantes para su próximo evento ahora.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              onClick={() => navigate('/register')}
              className="text-lg py-3 px-8"
            >
              Registrar Participante
            </Button>
            <Button 
              onClick={() => navigate('/participants')}
              variant="outline"
              className="text-lg py-3 px-8"
            >
              Ver Todos los Participantes
            </Button>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default HomePage;