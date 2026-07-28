/**
 * Mock service layer for Stripe (payment collection).
 * Simulates a customer completing payment on a hosted invoice link.
 */

export interface CreatePaymentLinkInput {
  invoiceNumber: string;
  amount: number;
}

export interface PaymentResult {
  paymentIntentId: string;
  status: "succeeded";
  amountReceived: number;
  paidAt: string;
}

export async function collectPayment(input: CreatePaymentLinkInput): Promise<PaymentResult> {
  await new Promise((resolve) => setTimeout(resolve, 700));
  return {
    paymentIntentId: `pi_${Math.random().toString(36).slice(2, 12)}`,
    status: "succeeded",
    amountReceived: input.amount,
    paidAt: new Date().toISOString(),
  };
}
