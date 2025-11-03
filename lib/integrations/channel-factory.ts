import { MessageChannel } from '@prisma/client';
import { sendTwilioMessage } from './twilio';
import { sendEmail } from './email';

export interface ChannelMessage {
  to: string;
  content: string;
  mediaUrls?: string[];
  metadata?: Record<string, any>;
}

export interface ChannelSender {
  send(message: ChannelMessage): Promise<{ success: boolean; id?: string }>;
  validateRecipient(recipient: string): boolean;
}

class SMSSender implements ChannelSender {
  async send(message: ChannelMessage) {
    const result = await sendTwilioMessage({
      to: message.to,
      body: message.content,
      mediaUrl: message.mediaUrls,
      channel: 'SMS',
    });
    return { success: result.success, id: result.sid };
  }
  
  validateRecipient(recipient: string): boolean {
    return /^\+?[1-9]\d{1,14}$/.test(recipient);
  }
}

class WhatsAppSender implements ChannelSender {
  async send(message: ChannelMessage) {
    const result = await sendTwilioMessage({
      to: message.to,
      body: message.content,
      mediaUrl: message.mediaUrls,
      channel: 'WHATSAPP',
    });
    return { success: result.success, id: result.sid };
  }
  
  validateRecipient(recipient: string): boolean {
    return /^\+?[1-9]\d{1,14}$/.test(recipient);
  }
}

class EmailSender implements ChannelSender {
  async send(message: ChannelMessage) {
    const result = await sendEmail({
      to: message.to,
      subject: message.metadata?.subject || 'Message from Unified Inbox',
      html: message.content,
    });
    return { success: result.success, id: result.id };
  }
  
  validateRecipient(recipient: string): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(recipient);
  }
}

export function createSender(channel: MessageChannel): ChannelSender {
  switch (channel) {
    case 'SMS':
      return new SMSSender();
    case 'WHATSAPP':
      return new WhatsAppSender();
    case 'EMAIL':
      return new EmailSender();
    default:
      throw new Error(`Unsupported channel: ${channel}`);
  }
}
