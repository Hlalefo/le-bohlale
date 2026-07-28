/**
 * Mock service layer for Xero — alternative accounting sync target.
 */

export interface SyncInvoiceInput {
  invoiceNumber: string;
  amount: number;
  status: "paid" | "sent";
}

export interface SyncInvoiceResult {
  xeroId: string;
  synced: boolean;
  syncedAt: string;
}

export async function syncInvoiceToXero(input: SyncInvoiceInput): Promise<SyncInvoiceResult> {
  await new Promise((resolve) => setTimeout(resolve, 400));
  return {
    xeroId: `xero_${Math.random().toString(36).slice(2, 9)}`,
    synced: true,
    syncedAt: new Date().toISOString(),
  };
}
