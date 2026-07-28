/**
 * Mock service layer for Twilio (WhatsApp / SMS reminders).
 */

export interface SendWhatsAppInput {
  to: string;
  message: string;
}

export interface SendWhatsAppResult {
  sid: string;
  status: "delivered";
  to: string;
  sentAt: string;
}

export async function sendWhatsApp(input: SendWhatsAppInput): Promise<SendWhatsAppResult> {
  await new Promise((resolve) => setTimeout(resolve, 650));
  return {
    sid: `WA${Math.random().toString(36).slice(2, 12)}`,
    status: "delivered",
    to: input.to,
    sentAt: new Date().toISOString(),
  };
}
