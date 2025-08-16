import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Check, Copy, Smartphone } from 'lucide-react';
import Layout from '../components/layout/Layout';
import Button from '../components/common/Button';
import IdCard from '../components/id-card/IdCard';
import { useAppContext } from '../contexts/AppContext';

const SuccessPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getParticipant } = useAppContext();
  const [copied, setCopied] = useState(false);
  const [participant, setParticipant] = useState(id ? getParticipant(id) : undefined);
  
  useEffect(() => {
    if (!id || !participant) {
      navigate('/register');
    }
  }, [id, participant, navigate]);
  
  const publicUrl = `${window.location.origin}/id/${id}`;
  
  const handleCopyUrl = () => {
    navigator.clipboard.writeText(publicUrl).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };
  
  if (!participant) {
    return null;
  }
  
  return (
    <Layout>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          <div className="bg-green-600 p-6 text-center">
            <div className="inline-flex items-center justify-center bg-white rounded-full p-2 mb-4">
              <Check className="h-8 w-8 text-green-600" />
            </div>
            <h1 className="text-2xl font-bold text-white">¡Registro Exitoso!</h1>
            <p className="mt-2 text-green-100">
              El participante ha sido registrado correctamente.
            </p>
          </div>
          
          <div className="p-6">
            <div className="flex justify-center mb-8">
              <IdCard participant={participant} />
            </div>
            
            <div className="mt-8 bg-gray-50 p-4 rounded-lg">
              <h2 className="text-lg font-semibold mb-2 text-center">URL de Acceso Único</h2>
              <p className="text-sm text-gray-600 mb-4 text-center">
                Escriba esta URL en un chip NFC usando un teléfono Android para crear la tarjeta de acceso
              </p>
              
              <div className="flex items-center">
                <input
                  type="text"
                  value={publicUrl}
                  readOnly
                  className="flex-1 p-2 border border-gray-300 rounded-l-md bg-gray-100 text-gray-700"
                />
                <button
                  onClick={handleCopyUrl}
                  className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-r-md transition-colors"
                >
                  {copied ? <Check size={20} /> : <Copy size={20} />}
                </button>
              </div>
            </div>
            
            <div className="mt-8 border-t border-gray-200 pt-6">
              <h2 className="text-lg font-semibold mb-4">Instrucciones para Escribir NFC</h2>
              
              <div className="bg-blue-50 p-4 rounded-lg">
                <div className="flex items-start">
                  <Smartphone className="h-5 w-5 text-blue-600 mr-2 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-medium text-blue-800">Escribir en NFC (Solo Android)</h3>
                    <ol className="mt-2 text-sm text-gray-700 list-decimal pl-4 space-y-2">
                      <li>En su dispositivo Android, copie la URL anterior</li>
                      <li>Descargue una aplicación de escritura NFC de la Play Store</li>
                      <li>Abra la aplicación y seleccione "Escribir URL" o una opción similar</li>
                      <li>Pegue la URL copiada</li>
                      <li>Toque "Escribir" y acerque el chip NFC a su teléfono</li>
                      <li>Espere la confirmación de que la escritura fue exitosa</li>
                    </ol>
                  </div>
                </div>
              </div>
              
              <div className="mt-6 text-center text-gray-600 text-sm">
                <p>Cualquier persona puede acceder a este ID digital escaneando el chip NFC con cualquier smartphone.</p>
              </div>
              
              <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
                <Button
                  onClick={() => navigate('/register')}
                  className="sm:flex-1"
                >
                  Registrar Otro Participante
                </Button>
                <Button
                  onClick={() => navigate('/participants')}
                  variant="outline"
                  className="sm:flex-1"
                >
                  Ver Todos los Participantes
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default SuccessPage;