/**
 * Mock service layer for Supabase (invoice database + auth).
 * Reads/writes against the in-memory mock dataset so the demo runs
 * entirely client-side with no real backend.
 */

import { mockInvoices, type Invoice } from "@/lib/mock-data";

export async function getInvoices(): Promise<Invoice[]> {
  await new Promise((resolve) => setTimeout(resolve, 200));
  return mockInvoices;
}

export async function updateInvoiceStatus(
  invoiceId: string,
  status: Invoice["status"]
): Promise<{ id: string; status: Invoice["status"] }> {
  await new Promise((resolve) => setTimeout(resolve, 250));
  return { id: invoiceId, status };
}
