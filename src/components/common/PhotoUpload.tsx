import React, { useState, useRef } from 'react';
import { Camera } from 'lucide-react';
import Button from './Button';

interface PhotoUploadProps {
  onPhotoCapture: (dataUrl: string) => void;
  currentPhoto?: string;
}

const PhotoUpload: React.FC<PhotoUploadProps> = ({ onPhotoCapture, currentPhoto }) => {
  const [photo, setPhoto] = useState<string | undefined>(currentPhoto);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    if (file.size > 5 * 1024 * 1024) {
      setError('Archivo demasiado grande. El tamaño máximo es 5MB.');
      return;
    }
    
    if (!file.type.match('image.*')) {
      setError('Por favor, seleccione un archivo de imagen.');
      return;
    }
    
    setError(null);
    
    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target?.result as string;
      setPhoto(dataUrl);
      onPhotoCapture(dataUrl);
    };
    reader.readAsDataURL(file);
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="mb-4">
      <label className="block text-sm font-medium text-gray-700 mb-1">
        Foto
        <span className="text-red-500 ml-1">*</span>
      </label>
      
      <div className="mt-1 flex flex-col items-center">
        {photo ? (
          <div className="relative w-32 h-32 mb-2">
            <img
              src={photo}
              alt="Vista previa"
              className="w-full h-full object-cover rounded-md"
            />
            <button
              type="button"
              onClick={() => {
                setPhoto(undefined);
                onPhotoCapture('');
              }}
              className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 shadow-md hover:bg-red-600 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </div>
        ) : (
          <div
            onClick={triggerFileInput}
            className="w-32 h-32 border-2 border-dashed border-gray-300 rounded-md flex flex-col items-center justify-center cursor-pointer hover:border-blue-500 transition-colors mb-2"
          >
            <Camera size={24} className="text-gray-400" />
            <span className="mt-2 text-sm text-gray-500">Subir foto</span>
          </div>
        )}
        
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
        />
        
        <Button
          onClick={triggerFileInput}
          variant="outline"
          className="mt-2"
        >
          {photo ? 'Cambiar Foto' : 'Seleccionar Foto'}
        </Button>
        
        {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
      </div>
    </div>
  );
};

export default PhotoUpload;