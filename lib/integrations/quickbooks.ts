/**
 * Mock service layer for QuickBooks.
 * Represents a one-way sync of paid invoices into the client's existing
 * accounting software — Le Bohlale does not replace accounting tools.
 */

export interface SyncInvoiceInput {
  invoiceNumber: string;
  amount: number;
  status: "paid" | "sent";
}

export interface SyncInvoiceResult {
  quickbooksId: string;
  synced: boolean;
  syncedAt: string;
}

export async function syncInvoiceToQuickBooks(input: SyncInvoiceInput): Promise<SyncInvoiceResult> {
  await new Promise((resolve) => setTimeout(resolve, 400));
  return {
    quickbooksId: `qb_${Math.random().toString(36).slice(2, 9)}`,
    synced: true,
    syncedAt: new Date().toISOString(),
  };
}
