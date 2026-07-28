/**
 * Mock service layer for Resend (transactional email).
 * In production this would call the real Resend API. Here it simulates
 * latency and returns a realistic response shape so the UI behaves exactly
 * as it would against a live integration.
 */

export interface SendEmailInput {
  to: string;
  subject: string;
  template: "invoice" | "reminder" | "receipt";
  data: Record<string, string | number>;
}

export interface SendEmailResult {
  id: string;
  status: "delivered";
  to: string;
  subject: string;
  sentAt: string;
}

export async function sendEmail(input: SendEmailInput): Promise<SendEmailResult> {
  await new Promise((resolve) => setTimeout(resolve, 550));
  return {
    id: `email_${Math.random().toString(36).slice(2, 10)}`,
    status: "delivered",
    to: input.to,
    subject: input.subject,
    sentAt: new Date().toISOString(),
  };
}
