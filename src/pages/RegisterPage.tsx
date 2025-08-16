import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserPlus } from 'lucide-react';
import Layout from '../components/layout/Layout';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import PhotoUpload from '../components/common/PhotoUpload';
import { useAppContext } from '../contexts/AppContext';
import DniOcrUpload from '../components/common/DniOcrUpload';

interface FormData {
  name: string;
  dni: string;
  dateOfBirth: string;
  school: string;
  photoUrl: string;
}

interface FormErrors {
  name?: string;
  dni?: string;
  dateOfBirth?: string;
  school?: string;
  photoUrl?: string;
}

const RegisterPage: React.FC = () => {
  const navigate = useNavigate();
  const { addParticipant } = useAppContext();
  
  const [formData, setFormData] = useState<FormData>({
    name: '',
    dni: '',
    dateOfBirth: '',
    school: '',
    photoUrl: '',
  });
  
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // NUEVO: Autocompletar campos desde OCR
  const handleDniExtract = (data: { nombre: string; dni: string; fechaNacimiento: string }) => {
    setFormData(prev => ({
      ...prev,
      name: data.nombre || prev.name,
      dni: data.dni || prev.dni,
      dateOfBirth: data.fechaNacimiento ? formatFechaNacimiento(data.fechaNacimiento) : prev.dateOfBirth,
    }));
  };

  // Convierte dd/mm/aaaa a aaaa-mm-dd para el input type="date"
  function formatFechaNacimiento(fecha: string): string {
    const match = fecha.match(/(\d{2})\/(\d{2})\/(\d{4})/);
    if (match) {
      return `${match[3]}-${match[2]}-${match[1]}`;
    }
    return fecha;
  }
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
    
    if (errors[id as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [id]: undefined }));
    }
  };
  
  const handlePhotoCapture = (dataUrl: string) => {
    setFormData(prev => ({ ...prev, photoUrl: dataUrl }));
    
    if (errors.photoUrl) {
      setErrors(prev => ({ ...prev, photoUrl: undefined }));
    }
  };
  
  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'El nombre es requerido';
    }
    
    if (!formData.dni.trim()) {
      newErrors.dni = 'El DNI es requerido';
    }
    
    if (!formData.dateOfBirth) {
      newErrors.dateOfBirth = 'La fecha de nacimiento es requerida';
    }
    
    if (!formData.school.trim()) {
      newErrors.school = 'La escuela es requerida';
    }
    
    if (!formData.photoUrl) {
      newErrors.photoUrl = 'La foto es requerida';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setIsSubmitting(true);
    
    try {
      const participantId = addParticipant(formData);
      navigate(`/success/${participantId}`);
    } catch (error) {
      console.error('Error al registrar participante:', error);
      alert('Ocurrió un error al registrar el participante. Por favor, intente nuevamente.');
    } finally {
      setIsSubmitting(false);
    }
  };
  
  return (
    <Layout>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-blue-800 p-6">
            <div className="flex items-center">
              <UserPlus className="h-8 w-8 text-white" />
              <h1 className="ml-3 text-2xl font-bold text-white">Registrar Nuevo Participante</h1>
            </div>
            <p className="mt-2 text-blue-100">
              Ingrese la información del participante para generar un ID digital único.
            </p>
          </div>

          {/* NUEVO: OCR DNI */}
          <div className="p-6 flex flex-col items-center">
            <DniOcrUpload onExtract={handleDniExtract} />
          </div>
          
          <form onSubmit={handleSubmit} className="p-6 pt-0">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                id="name"
                label="Nombre Completo"
                value={formData.name}
                onChange={handleChange}
                placeholder="Ingrese nombre completo"
                required
                error={errors.name}
              />
              
              <Input
                id="dni"
                label="DNI"
                value={formData.dni}
                onChange={handleChange}
                placeholder="Ingrese número de DNI"
                required
                error={errors.dni}
              />
              
              <Input
                id="dateOfBirth"
                label="Fecha de Nacimiento"
                type="date"
                value={formData.dateOfBirth}
                onChange={handleChange}
                required
                error={errors.dateOfBirth}
              />
              
              <Input
                id="school"
                label="Escuela"
                value={formData.school}
                onChange={handleChange}
                placeholder="Ingrese nombre de la escuela"
                required
                error={errors.school}
              />
            </div>
            
            <div className="mt-6 flex justify-center">
              <PhotoUpload
                onPhotoCapture={handlePhotoCapture}
                currentPhoto={formData.photoUrl}
              />
            </div>
            {errors.photoUrl && (
              <p className="mt-1 text-sm text-red-500 text-center">{errors.photoUrl}</p>
            )}
            
            <div className="mt-8 flex justify-end">
              <Button
                type="button"
                variant="secondary"
                onClick={() => navigate('/')}
                className="mr-4"
                disabled={isSubmitting}
              >
                Cancelar
              </Button>
              <Button
                type="submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Registrando...' : 'Registrar Participante'}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
};

export default RegisterPage;