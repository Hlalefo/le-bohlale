export type InvoiceStatus = "draft" | "sent" | "reminded" | "escalated" | "paid";

export interface Invoice {
  id: string;
  number: string;
  company: string;
  client: string;
  clientEmail: string;
  amount: number;
  dueDate: string;
  description: string;
  status: InvoiceStatus;
  reminderSent: string;
}

export const mockInvoices: Invoice[] = [
  {
    id: "inv-1024",
    number: "INV-1024",
    company: "Le Bohlale Client Co.",
    client: "Kagiso Fittings",
    clientEmail: "accounts@kagisofittings.co.za",
    amount: 14500,
    dueDate: "2026-08-09",
    description: "Site electrical supplies — August order",
    status: "paid",
    reminderSent: "—",
  },
  {
    id: "inv-1025",
    number: "INV-1025",
    company: "Le Bohlale Client Co.",
    client: "Riverstone Logistics",
    clientEmail: "finance@riverstonelogistics.com",
    amount: 62000,
    dueDate: "2026-08-14",
    description: "Q3 freight services",
    status: "sent",
    reminderSent: "Day 3",
  },
  {
    id: "inv-1026",
    number: "INV-1026",
    company: "Le Bohlale Client Co.",
    client: "Sanele & Co",
    clientEmail: "billing@saneleco.co.za",
    amount: 8200,
    dueDate: "2026-07-30",
    description: "Consulting retainer — July",
    status: "escalated",
    reminderSent: "WhatsApp sent",
  },
  {
    id: "inv-1027",
    number: "INV-1027",
    company: "Le Bohlale Client Co.",
    client: "Thabo Interiors",
    clientEmail: "accounts@thablointeriors.co.za",
    amount: 41750,
    dueDate: "2026-08-20",
    description: "Office fit-out materials",
    status: "reminded",
    reminderSent: "Scheduled",
  },
];

export const dashboardMetrics = {
  invoicesSent: 142,
  paid: 119,
  overdue: 12,
  collectedThisMonth: 892400,
  avgDaysToPay: 6.1,
  cashExpectedThisWeek: 214000,
  outstandingBalance: 156300,
};

export const businessImpact = {
  before: {
    collectionTime: "18 days",
    manualReminders: "12",
    outstandingInvoices: "47",
    cashFlowVisibility: "Poor",
  },
  after: {
    collectionTime: "6 days",
    manualReminders: "0",
    outstandingInvoices: "12",
    cashFlowVisibility: "Excellent",
  },
  adminHoursSaved: 18,
};

export const statHighlights = [
  { label: "Average payment time reduced", value: 67, suffix: "%" },
  { label: "Manual follow-up emails", value: 0, suffix: "" },
  { label: "Invoices automatically tracked", value: 100, suffix: "%" },
  { label: "Payment reminders sent automatically", value: 3, suffix: "×" },
  { label: "Hours saved monthly", value: 18, suffix: "h" },
];
