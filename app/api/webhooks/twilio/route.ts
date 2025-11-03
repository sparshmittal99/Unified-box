import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { validateTwilioSignature } from '@/lib/integrations/twilio';
import { MessageChannel, MessageStatus } from '@prisma/client';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const params = Object.fromEntries(formData);
    
    const signature = request.headers.get('X-Twilio-Signature') || '';
    const url = request.url;
    
    if (!validateTwilioSignature(signature, url, params)) {
      return NextResponse.json({ error: 'Invalid signature' }, { status: 401 });
    }
    
    const {
      From: from,
      To: to,
      Body: body,
      MessageSid: messageSid,
      NumMedia: numMedia,
      MediaUrl0: mediaUrl,
    } = params;
    
    const channel: MessageChannel = (from as string).startsWith('whatsapp:')
      ? 'WHATSAPP'
      : 'SMS';
    
    const phoneNumber = (from as string).replace('whatsapp:', '');
    
    let contact = await prisma.contact.findFirst({
      where: {
        OR: [
          { phone: phoneNumber },
          { whatsappNumber: phoneNumber },
        ],
      },
    });
    
    if (!contact) {
      contact = await prisma.contact.create({
        data: {
          phone: channel === 'SMS' ? phoneNumber : undefined,
          whatsappNumber: channel === 'WHATSAPP' ? phoneNumber : undefined,
        },
      });
    }
    
    const mediaUrls = numMedia && parseInt(numMedia as string) > 0 
      ? [mediaUrl as string]
      : [];
    
    const message = await prisma.message.create({
      data: {
        contactId: contact.id,
        channel,
        direction: 'inbound',
        content: body as string,
        status: MessageStatus.DELIVERED,
        twilioSid: messageSid as string,
        mediaUrls,
        sentAt: new Date(),
      },
    });
    
    await prisma.activityLog.create({
      data: {
        action: 'MESSAGE_RECEIVED',
        resource: 'message',
        resourceId: message.id,
        metadata: { channel, from: phoneNumber },
      },
    });
    
    return NextResponse.json({ success: true, messageId: message.id });
  } catch (error) {
    console.error('Webhook error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
