import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Shield } from 'lucide-react';
import IdCard from '../components/id-card/IdCard';
import { useAppContext } from '../contexts/AppContext';
import Button from '../components/common/Button';

const IdCardPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getParticipant } = useAppContext();
  const [loading, setLoading] = useState(true);
  const [participant, setParticipant] = useState(id ? getParticipant(id) : undefined);
  
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);
    
    return () => clearTimeout(timer);
  }, []);
  
  useEffect(() => {
    if (!id) {
      navigate('/');
    }
  }, [id, navigate]);
  
  if (!id || (!loading && !participant)) {
    return (
      <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-4">
        <div className="bg-white rounded-xl shadow-md p-8 max-w-md w-full text-center">
          <div className="flex justify-center mb-4">
            <div className="bg-red-100 p-3 rounded-full">
              <Shield className="h-10 w-10 text-red-600" />
            </div>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">ID Inválido</h1>
          <p className="text-gray-600 mb-6">
            El ID que intenta acceder no existe o ha sido eliminado.
          </p>
          <Button onClick={() => navigate('/')}>
            Ir al Inicio
          </Button>
        </div>
      </div>
    );
  }
  
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="animate-pulse flex flex-col items-center">
          <div className="rounded-full bg-gray-300 h-16 w-16 mb-4"></div>
          <div className="h-4 bg-gray-300 rounded w-32 mb-2"></div>
          <div className="h-4 bg-gray-300 rounded w-48"></div>
        </div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-4">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Carnet Digital</h1>
          <p className="text-gray-600">Esta es una identificación oficial del participante</p>
        </div>
        
        <div className="mb-8 transform transition-all duration-500 hover:scale-105">
          <IdCard participant={participant!} />
        </div>
        
        <div className="bg-white rounded-xl p-4 shadow-md">
          <div className="flex items-center justify-center gap-2 text-blue-600 font-medium">
            <Shield className="h-5 w-5" />
            <span>Sistema de Control de Acceso Verificado</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IdCardPage;