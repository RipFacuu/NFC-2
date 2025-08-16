export interface Participant {
  id: string;
  name: string;
  dni: string;
  dateOfBirth: string;
  school: string;
  photoUrl: string;
  createdAt: string;
}

export interface AppContextType {
  participants: Participant[];
  addParticipant: (participant: Omit<Participant, 'id' | 'createdAt'>) => string;
  getParticipant: (id: string) => Participant | undefined;
}