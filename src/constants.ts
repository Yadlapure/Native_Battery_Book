import { Ticket, ServiceHistoryItem, Battery, Message } from './types';

export const TICKETS: Ticket[] = [
  {
    id: 'TK-842',
    title: 'Battery Replacement Issue',
    status: 'Open',
    description: 'The device is overheating during normal usage and draining rapidly.',
    date: 'Oct 24, 2023',
    team: 'Tech Support Team',
  },
  {
    id: 'TK-721',
    title: 'Screen Flickering',
    status: 'In Progress',
    description: 'Screen brightness fluctuates randomly after the last software update.',
    date: 'Oct 22, 2023',
    team: 'Hardware Specialist',
  },
  {
    id: 'TK-610',
    title: 'Account Access Error',
    status: 'Closed',
    description: 'User cannot log in through the mobile application interface.',
    date: 'Oct 18, 2023',
    team: 'Security Team',
  },
  {
    id: 'TK-554',
    title: 'Payment Gateway Timeout',
    status: 'Open',
    description: 'Multiple customers reporting 504 errors during checkout.',
    date: 'Oct 15, 2023',
    team: 'Billing Team',
  },
];

export const SERVICE_HISTORY: ServiceHistoryItem[] = [
  {
    id: '#98221',
    title: 'On-site Quick Charge',
    vehicle: 'Tesla Model 3',
    location: 'Downtown Area',
    date: 'Oct 24, 2023 • 2:30 PM',
    price: '$45.00',
    type: 'charge',
  },
  {
    id: '#85104',
    title: 'Battery Diagnosis & Sync',
    vehicle: 'Ford Mustang Mach-E',
    location: 'Home',
    date: 'Sep 12, 2023 • 10:15 AM',
    price: '$89.00',
    type: 'sync',
  },
  {
    id: '#72391',
    title: 'Emergency Jump Start',
    vehicle: 'Tesla Model 3',
    location: 'Hwy 101 Exit',
    date: 'Aug 05, 2023 • 11:45 PM',
    price: '$120.00',
    type: 'jumpstart',
  },
];

export const BATTERIES: Battery[] = [
  {
    id: '1',
    name: 'EverStart Maxx',
    price: '$129.99',
    warranty: '3-Year Warranty',
    description: 'Reliable starting power in all climates. Maintenance-free design.',
    tag: 'Best Seller',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC39ARgwFIE-VT6rFyoij3uHRK0aP5sqOMCWWRquTVvW1hbMKXdLz7Z70u382o30FrZ7Ft3N70TrdVlSQQBMUtzd6rQFkSlAnlecF9jwd9qcv_20PXcgsi1lUIoc-MIYc-6qldkXIp8ST4hOlsa5aY97GTmBtPY6CkU-I1aAjl0wCGPic8H8E3SNpBnBJ18_eWqf9eOxi1xkEVzXJFVwta7GnnKJP4cRcrjIbqx1wpol6Ds27ZgIL94uC9aarHc2qYGq3CYMIvp_U8E',
  },
  {
    id: '2',
    name: 'DieHard Platinum',
    price: '$189.99',
    warranty: '4-Year Warranty',
    description: 'AGM technology for extreme temperatures and high electrical demands.',
    tag: 'Premium',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDj-1J0dw_M-o6Fh1Zoo4CdkvC6gcMGAm5RNeI3DT1cKcXfZ8_J8nKv7gguD3m5g4UGJE2Xl_4BQ5lpBu0T4QMxk2gM3L9g7rVHEMRtMzpIO4z4maVhY4x5BnStmqJ7sKRrX77qiyMgb-sFAkgSV8I139fTQOG9Bs8aMKF4JSCbNcVFA9e1BtohawL85o7rNRzPhdONg7A8tAh67PkSMuQ9I69f6aE4yLao5pscArEG8xFweuIbyTqbrjH6VN5HuKQLUFemYz6ivwRg',
  },
  {
    id: '3',
    name: 'Optima RedTop',
    price: '$245.00',
    warranty: '3-Year Warranty',
    description: 'Ultimate starting power for heavy-duty engines and modifications.',
    tag: 'Performance',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCyaAiJnGOFXD-EwK1iXon0SHZQ5LqNTFrdhYmctA_PvYzqHEpsfAjByOMkFzSXjfuFntQMJjdqSuaqpGLxGKQE2qpx-emIZu7yt80i4PZgi5yoln6Sv-uGrwAjUk_AvU1SG3tXZs86a_mEVS6z7z7DRFOUV4umWpjiAsURgW5L84anBrWz5Jt9qekhjRjtmYUNma1bq6yhK6UASXkDjw21zeliIZ-gIyqkNq4OqZPFVhXsp4TXi6Et5T-ynOOGOHDMuF0vndNIeeKC',
  },
];

export const CHAT_HISTORY: Message[] = [
  {
    id: '1',
    sender: 'agent',
    text: "Hello! How can I help you with your BatteryCare app today? I'm here to assist with any technical issues or subscription questions.",
    time: '10:05 AM',
  },
  {
    id: '2',
    sender: 'user',
    text: "My battery health percentage isn't updating correctly. It's been stuck at 88% for three weeks despite several charge cycles.",
    time: '10:07 AM',
  },
  {
    id: '3',
    sender: 'agent',
    text: "I see. That can sometimes happen if the background calibration service is paused. Have you tried recalibrating the sensors in the settings menu?",
    time: '10:08 AM',
  },
];
