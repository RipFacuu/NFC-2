import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Users, Plus, ExternalLink } from 'lucide-react';
import Layout from '../components/layout/Layout';
import Button from '../components/common/Button';
import IdCard from '../components/id-card/IdCard';
import { useAppContext } from '../contexts/AppContext';

const ParticipantsPage: React.FC = () => {
  const navigate = useNavigate();
  const { participants } = useAppContext();
  const [searchTerm, setSearchTerm] = useState('');
  
  const filteredParticipants = participants.filter(participant => {
    const searchLower = searchTerm.toLowerCase();
    return (
      participant.name.toLowerCase().includes(searchLower) ||
      participant.dni.toLowerCase().includes(searchLower) ||
      participant.school.toLowerCase().includes(searchLower)
    );
  });
  
  const handleCopyUrl = (id: string) => {
    const url = `${window.location.origin}/id/${id}`;
    navigator.clipboard.writeText(url);
    alert('¡URL copiada al portapapeles!');
  };
  
  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center mb-8">
          <div className="flex items-center mb-4 md:mb-0">
            <Users className="h-6 w-6 text-blue-600 mr-2" />
            <h1 className="text-2xl font-bold text-gray-900">Participantes Registrados</h1>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Buscar participantes..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            
            <Button
              onClick={() => navigate('/register')}
              className="whitespace-nowrap"
            >
              <Plus className="h-5 w-5 mr-1" />
              Nuevo Participante
            </Button>
          </div>
        </div>
        
        {participants.length === 0 ? (
          <div className="bg-white rounded-xl shadow-md p-8 text-center">
            <div className="inline-flex items-center justify-center bg-blue-100 rounded-full p-3 mb-4">
              <Users className="h-8 w-8 text-blue-600" />
            </div>
            <h2 className="text-xl font-semibold mb-2">No Hay Participantes Aún</h2>
            <p className="text-gray-600 mb-6">
              Comience registrando su primer participante en el sistema.
            </p>
            <Button onClick={() => navigate('/register')}>
              Registrar Nuevo Participante
            </Button>
          </div>
        ) : filteredParticipants.length === 0 ? (
          <div className="bg-white rounded-xl shadow-md p-8 text-center">
            <h2 className="text-xl font-semibold mb-2">No Se Encontraron Resultados</h2>
            <p className="text-gray-600">
              Ningún participante coincide con su búsqueda. Intente con otros términos.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredParticipants.map(participant => (
              <div 
                key={participant.id}
                className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow"
              >
                <div className="p-4">
                  <IdCard participant={participant} compact />
                </div>
                
                <div className="border-t border-gray-100 p-4 bg-gray-50 flex justify-between items-center">
                  <button
                    onClick={() => handleCopyUrl(participant.id)}
                    className="text-blue-600 hover:text-blue-800 text-sm font-medium flex items-center"
                  >
                    <ExternalLink className="h-4 w-4 mr-1" />
                    Copiar URL
                  </button>
                  
                  <button
                    onClick={() => navigate(`/id/${participant.id}`)}
                    className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                  >
                    Ver ID Completo
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
};

export default ParticipantsPage;