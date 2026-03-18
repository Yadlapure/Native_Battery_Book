export type Screen = 'home' | 'tickets' | 'chat' | 'profile' | 'request' | 'catalog' | 'tracking';

export interface Battery {
  id: string;
  name: string;
  brand: string;
  price: string;
  warranty: string;
  rating: number;
  image: string;
  specs: string[];
}

export interface Ticket {
  id: string;
  title: string;
  status: 'Open' | 'In Progress' | 'Closed';
  date: string;
  description: string;
  team: string;
}

export interface ServiceHistoryItem {
  id: string;
  title: string;
  vehicle: string;
  date: string;
  price: string;
  status: string;
  location: string;
  type: 'charge' | 'sync' | 'jumpstart';
}

export interface Message {
  id: string;
  text: string;
  sender: 'user' | 'agent';
  timestamp: string;
}
