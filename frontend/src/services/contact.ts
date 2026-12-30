import { request } from './api';

export interface ContactMessage {
  name: string;
  email: string;
  phone?: string;
  zipCode?: string;
  message: string;
}

export function sendContactMessage(body: ContactMessage): Promise<void> {
  return request('/contact', { method: 'POST', body });
}
