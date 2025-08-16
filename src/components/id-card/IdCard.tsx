import React from 'react';
import { Participant } from '../../types';
import carnetImg from '../../assets/carnet.jpeg';

interface IdCardProps {
  participant: Participant;
  compact?: boolean;
}

const IdCard: React.FC<IdCardProps> = ({ participant }) => {
  
  return (
    <div
      style={{
        width: 900,
        height: 290,
        backgroundImage: `url(${carnetImg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        position: 'relative',
        fontFamily: 'Arial, Arial Black, sans-serif',
      }}
    >
      {/* Foto */}
      <div style={{
        position: 'absolute',
        top: 32,
        left: 38,
        width: 210,
        height: 180,
        background: '#fff',
        border: '2px solid #222',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}>
        {participant.photoUrl && (
          <img
            src={participant.photoUrl}
            alt={participant.name}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        )}
      </div>
      {/* Escuela */}
      <div style={{
        position: 'absolute',
        top: 98,
        left: 390,
        fontSize: 34,
        fontWeight: 900,
        color: '#222',
        width: 400,
        textAlign: 'left',
        letterSpacing: 1.2,
        fontFamily: 'Arial Black, Arial, sans-serif',
        textShadow: '1px 1px 0 #fff, 2px 2px 0 #fff',
      }}>{participant.school}</div>
      {/* Apellido y Nombres */}
      <div style={{
        position: 'absolute',
        top: 225,
        left: 60,
        fontSize: 32,
        fontWeight: 900,
        color: '#222',
        width: 600,
        textAlign: 'left',
        letterSpacing: 1.2,
        fontFamily: 'Arial Black, Arial, sans-serif',
        textShadow: '1px 1px 0 #fff, 2px 2px 0 #fff',
      }}>{participant.name}</div>
      {/* Fecha de Nac. */}
      <div style={{
        position: 'absolute',
        top: 265,
        left: 60,
        fontSize: 22,
        color: '#222',
        fontWeight: 700,
        fontFamily: 'Arial, sans-serif',
        background: 'rgba(255,255,255,0.7)',
        padding: '0 4px',
        borderRadius: 2,
      }}>Fecha de Nac.: {participant.dateOfBirth}</div>
      {/* DNI */}
      <div style={{
        position: 'absolute',
        top: 265,
        left: 370,
        fontSize: 22,
        color: '#222',
        fontWeight: 700,
        fontFamily: 'Arial, sans-serif',
        background: 'rgba(255,255,255,0.7)',
        padding: '0 4px',
        borderRadius: 2,
      }}>D.N.I. N°: {participant.dni}</div>
    </div>
  );
};

export default IdCard;