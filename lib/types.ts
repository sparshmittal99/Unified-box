import { MessageChannel, MessageStatus, UserRole } from '@prisma/client';

export interface Message {
  id: string;
  contactId: string;
  userId?: string;
  channel: MessageChannel;
  direction: 'inbound' | 'outbound';
  content: string;
  status: MessageStatus;
  mediaUrls: string[];
  sentAt?: Date;
  createdAt: Date;
}

export interface Contact {
  id: string;
  name?: string;
  phone?: string;
  email?: string;
  whatsappNumber?: string;
  tags: string[];
  messages?: Message[];
  _count?: {
    messages: number;
    notes: number;
  };
}

export interface User {
  id: string;
  email: string;
  name?: string;
  role: UserRole;
  image?: string;
}

export interface AnalyticsData {
  messagesByChannel: Array<{ channel: string; count: number }>;
  avgResponseTime: number;
  messagesByStatus: Array<{ status: string; count: number }>;
  topContacts: Array<{ id: string; name: string; messageCount: number }>;
}
