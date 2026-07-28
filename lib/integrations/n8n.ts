/**
 * Mock service layer for n8n (workflow orchestration).
 * Represents the automation engine that sequences reminders, escalations
 * and dashboard updates without a human triggering each step.
 */

export interface WorkflowTriggerInput {
  workflowId: "invoice-followup";
  invoiceId: string;
  event: "invoice.created" | "invoice.overdue" | "invoice.paid";
}

export interface WorkflowTriggerResult {
  executionId: string;
  status: "success";
  triggeredAt: string;
}

export async function triggerWorkflow(input: WorkflowTriggerInput): Promise<WorkflowTriggerResult> {
  await new Promise((resolve) => setTimeout(resolve, 300));
  return {
    executionId: `exec_${Math.random().toString(36).slice(2, 10)}`,
    status: "success",
    triggeredAt: new Date().toISOString(),
  };
}
