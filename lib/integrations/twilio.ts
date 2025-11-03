import twilio from 'twilio';
import { z } from 'zod';

const twilioClient = twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
);

export const SendMessageSchema = z.object({
  to: z.string(),
  body: z.string(),
  mediaUrl: z.array(z.string()).optional(),
  channel: z.enum(['SMS', 'WHATSAPP']),
});

export type SendMessageInput = z.infer<typeof SendMessageSchema>;

export async function sendTwilioMessage(input: SendMessageInput) {
  const { to, body, mediaUrl, channel } = input;
  
  const from = channel === 'WHATSAPP' 
    ? process.env.TWILIO_WHATSAPP_NUMBER 
    : process.env.TWILIO_PHONE_NUMBER;
  
  const formattedTo = channel === 'WHATSAPP' ? `whatsapp:${to}` : to;
  
  try {
    const message = await twilioClient.messages.create({
      from,
      to: formattedTo,
      body,
      mediaUrl,
    });
    
    return { success: true, sid: message.sid };
  } catch (error) {
    console.error('Twilio send error:', error);
    throw new Error(`Failed to send ${channel} message`);
  }
}

export function validateTwilioSignature(
  signature: string,
  url: string,
  params: Record<string, any>
): boolean {
  const authToken = process.env.TWILIO_AUTH_TOKEN!;
  return twilio.validateRequest(authToken, signature, url, params);
}
