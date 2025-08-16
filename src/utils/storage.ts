import { Participant } from '../types';

// In a real app, this would be replaced with a proper backend/database
const STORAGE_KEY = 'nfc_access_participants';

// Get all participants from local storage
export const getParticipants = (): Participant[] => {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return [];
  try {
    return JSON.parse(stored);
  } catch (error) {
    console.error('Failed to parse participants from storage:', error);
    return [];
  }
};

// Save all participants to local storage
export const saveParticipants = (participants: Participant[]): void => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(participants));
};

// Generate a unique ID
export const generateUniqueId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substring(2, 7);
};

// Get a single participant by ID
export const getParticipantById = (id: string): Participant | undefined => {
  const participants = getParticipants();
  return participants.find(p => p.id === id);
};

// Add a new participant
export const addParticipant = (participantData: Omit<Participant, 'id' | 'createdAt'>): string => {
  const participants = getParticipants();
  const id = generateUniqueId();
  
  const newParticipant: Participant = {
    ...participantData,
    id,
    createdAt: new Date().toISOString()
  };
  
  participants.push(newParticipant);
  saveParticipants(participants);
  
  return id;
};