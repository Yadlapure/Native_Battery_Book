import { Battery, Ticket, ServiceHistoryItem, Message } from './types';

export const BATTERIES: Battery[] = [
  {
    id: '1',
    name: 'Enduro Max 12V',
    brand: 'PowerSource',
    price: '$189.00',
    warranty: '3 Years',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1620939511593-eb6967e7801b?auto=format&fit=crop&q=80&w=400',
    specs: ['750 CCA', '90Ah', 'Maintenance Free']
  },
  {
    id: '2',
    name: 'UltraLite Lithium',
    brand: 'VoltEdge',
    price: '$299.00',
    warranty: '5 Years',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&q=80&w=400',
    specs: ['800 CCA', '100Ah', 'Lightweight']
  }
];

export const TICKETS: Ticket[] = [
  {
    id: 'TK-8821',
    title: 'Battery Not Charging',
    status: 'In Progress',
    date: 'Oct 12, 2023',
    description: 'My Tesla Model 3 is showing a battery warning and won\'t charge above 20%.',
    team: 'Technical Support'
  },
  {
    id: 'TK-8819',
    title: 'Jumpstart Request',
    status: 'Closed',
    date: 'Sep 28, 2023',
    description: 'Need immediate assistance for a dead battery in downtown parking.',
    team: 'Roadside Assistance'
  }
];

export const SERVICE_HISTORY: ServiceHistoryItem[] = [
  {
    id: 'SR-102',
    title: 'Battery Replacement',
    vehicle: 'Tesla Model 3',
    date: 'Oct 05, 2023',
    price: '$210.00',
    status: 'Completed',
    location: 'San Francisco, CA',
    type: 'charge'
  },
  {
    id: 'SR-098',
    title: 'System Diagnostics',
    vehicle: 'Ford Mustang Mach-E',
    date: 'Sep 15, 2023',
    price: '$45.00',
    status: 'Completed',
    location: 'Oakland, CA',
    type: 'sync'
  }
];

export const INITIAL_MESSAGES: Message[] = [
  { id: '1', text: 'Hello Alexander! How can I help you today?', sender: 'agent', timestamp: '10:00 AM' },
  { id: '2', text: 'Hi, I have a question about my recent battery replacement.', sender: 'user', timestamp: '10:01 AM' },
  { id: '3', text: 'Sure, I can help with that. Which vehicle was it for?', sender: 'agent', timestamp: '10:02 AM' }
];
