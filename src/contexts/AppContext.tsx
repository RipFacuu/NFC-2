import React, { createContext, useContext, ReactNode, useState, useEffect } from 'react';
import { AppContextType, Participant } from '../types';
import { getParticipants, addParticipant as addParticipantToStorage, getParticipantById } from '../utils/storage';

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [participants, setParticipants] = useState<Participant[]>([]);

  useEffect(() => {
    // Load participants from storage on initial load
    setParticipants(getParticipants());
  }, []);

  const addParticipant = (participantData: Omit<Participant, 'id' | 'createdAt'>): string => {
    const id = addParticipantToStorage(participantData);
    setParticipants(getParticipants());
    return id;
  };

  const getParticipant = (id: string): Participant | undefined => {
    return getParticipantById(id);
  };

  return (
    <AppContext.Provider value={{ participants, addParticipant, getParticipant }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = (): AppContextType => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};