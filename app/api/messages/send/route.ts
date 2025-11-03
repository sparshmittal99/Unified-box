import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { createSender } from '@/lib/integrations/channel-factory';
import { MessageChannel, MessageStatus } from '@prisma/client';
import { z } from 'zod';

const SendMessageSchema = z.object({
  contactId: z.string(),
  channel: z.enum(['SMS', 'WHATSAPP', 'EMAIL']),
  content: z.string().min(1),
  mediaUrls: z.array(z.string()).optional(),
  scheduledAt: z.string().datetime().optional(),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validated = SendMessageSchema.parse(body);
    
    const contact = await prisma.contact.findUnique({
      where: { id: validated.contactId },
    });
    
    if (!contact) {
      return NextResponse.json({ error: 'Contact not found' }, { status: 404 });
    }
    
    let recipient: string;
    switch (validated.channel) {
      case 'SMS':
        recipient = contact.phone!;
        break;
      case 'WHATSAPP':
        recipient = contact.whatsappNumber || contact.phone!;
        break;
      case 'EMAIL':
        recipient = contact.email!;
        break;
      default:
        throw new Error('Invalid channel');
    }
    
    if (!recipient) {
      return NextResponse.json(
        { error: `No ${validated.channel} contact info available` },
        { status: 400 }
      );
    }
    
    if (validated.scheduledAt) {
      const message = await prisma.message.create({
        data: {
          contactId: contact.id,
          channel: validated.channel,
          direction: 'outbound',
          content: validated.content,
          status: MessageStatus.SCHEDULED,
          mediaUrls: validated.mediaUrls || [],
          scheduledAt: new Date(validated.scheduledAt),
        },
      });
      
      return NextResponse.json({ 
        success: true, 
        messageId: message.id,
        scheduled: true 
      });
    }
    
    const sender = createSender(validated.channel);
    
    if (!sender.validateRecipient(recipient)) {
      return NextResponse.json({ error: 'Invalid recipient format' }, { status: 400 });
    }
    
    const result = await sender.send({
      to: recipient,
      content: validated.content,
      mediaUrls: validated.mediaUrls,
    });
    
    const message = await prisma.message.create({
      data: {
        contactId: contact.id,
        channel: validated.channel,
        direction: 'outbound',
        content: validated.content,
        status: result.success ? MessageStatus.SENT : MessageStatus.FAILED,
        twilioSid: result.id,
        mediaUrls: validated.mediaUrls || [],
        sentAt: new Date(),
      },
    });
    
    return NextResponse.json({ 
      success: true, 
      messageId: message.id,
      externalId: result.id 
    });
  } catch (error) {
    console.error('Send message error:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to send message' },
      { status: 500 }
    );
  }
}
