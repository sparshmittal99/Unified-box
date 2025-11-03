import { Resend } from 'resend';
import { z } from 'zod';

const resend = new Resend(process.env.RESEND_API_KEY);

export const SendEmailSchema = z.object({
  to: z.string().email(),
  subject: z.string(),
  html: z.string(),
  from: z.string().optional(),
});

export type SendEmailInput = z.infer<typeof SendEmailSchema>;

export async function sendEmail(input: SendEmailInput) {
  try {
    const { data, error } = await resend.emails.send({
      from: input.from || process.env.EMAIL_FROM!,
      to: input.to,
      subject: input.subject,
      html: input.html,
    });
    
    if (error) throw error;
    
    return { success: true, id: data?.id };
  } catch (error) {
    console.error('Email send error:', error);
    throw new Error('Failed to send email');
  }
}
