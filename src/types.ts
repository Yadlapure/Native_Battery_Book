/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Screen = 'home' | 'tickets' | 'chat' | 'profile' | 'request' | 'catalog' | 'track';

export interface Ticket {
  id: string;
  title: string;
  status: 'Open' | 'In Progress' | 'Closed';
  description: string;
  date: string;
  team: string;
}

export interface ServiceHistoryItem {
  id: string;
  title: string;
  vehicle: string;
  location: string;
  date: string;
  price: string;
  type: 'charge' | 'sync' | 'jumpstart';
}

export interface Battery {
  id: string;
  name: string;
  price: string;
  warranty: string;
  description: string;
  tag?: string;
  image: string;
}

export interface Message {
  id: string;
  sender: 'agent' | 'user';
  text: string;
  time: string;
}
