import type { DemoRequestInput } from "@/lib/validations/demo-request";

export interface DemoLeadRecord
  extends Omit<DemoRequestInput, "companyWebsite"> {
  referenceId: string;
  receivedAt: string;
}

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const rateBuckets = new Map<string, number[]>();

/**
 * Sliding-window IP rate limiter to protect /api/demo-request from bursts.
 * State is per server instance (in memory): it resets on restart and is not
 * shared across replicas. Use a shared store (e.g. Redis) for multi-instance
 * deployments.
 */
export function checkDemoRateLimit(
  clientKey: string,
  now = Date.now(),
): { allowed: boolean; retryAfterSeconds: number } {
  const cutoff = now - RATE_LIMIT_WINDOW_MS;

  for (const [key, timestamps] of rateBuckets.entries()) {
    const active = timestamps.filter((ts) => ts > cutoff);
    if (active.length === 0) {
      rateBuckets.delete(key);
    } else {
      rateBuckets.set(key, active);
    }
  }

  const recent = rateBuckets.get(clientKey) ?? [];
  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    const oldest = recent[0] ?? now;
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((oldest + RATE_LIMIT_WINDOW_MS - now) / 1000),
    );
    return { allowed: false, retryAfterSeconds };
  }

  rateBuckets.set(clientKey, [...recent, now]);
  return { allowed: true, retryAfterSeconds: 0 };
}

export function resetDemoRateLimits(): void {
  rateBuckets.clear();
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function buildEmailHtml(lead: DemoLeadRecord): string {
  const modules =
    lead.interestedModules && lead.interestedModules.length > 0
      ? lead.interestedModules.join(", ")
      : "Not specified";
  const rows: [string, string][] = [
    ["Reference ID", lead.referenceId],
    ["Full Name", lead.fullName],
    ["Work Email", lead.workEmail],
    ["Phone", lead.phone || "Not provided"],
    ["Organization", lead.organizationName],
    ["Sector", lead.sectorType],
    ["Employee Scale", lead.employeeScale],
    ["Deployment", lead.deploymentPreference],
    ["Focus Areas", modules],
    ["Notes", lead.notes || "None"],
    ["Received At", lead.receivedAt],
  ];

  const tableRows = rows
    .map(
      ([label, val]) =>
        `<tr><td style="padding:6px 12px;font-weight:600;color:#030359;border-bottom:1px solid #e5e7eb;">${escapeHtml(label)}</td><td style="padding:6px 12px;color:#111827;border-bottom:1px solid #e5e7eb;">${escapeHtml(val)}</td></tr>`,
    )
    .join("");

  return `<div style="font-family:Roboto,Arial,sans-serif;max-width:600px;">
    <h2 style="color:#030359;margin-bottom:12px;">New gCODE HRMS Institutional Request</h2>
    <table style="width:100%;border-collapse:collapse;border:1px solid #e5e7eb;">${tableRows}</table>
  </div>`;
}

/**
 * Dispatches validated leads to configured webhook and/or Resend email API.
 * Falls back to structured server audit output when no external channel is configured.
 */
export async function deliverDemoRequest(
  lead: DemoLeadRecord,
): Promise<{ channels: string[]; failed: string[] }> {
  const webhookUrl = process.env.DEMO_WEBHOOK_URL?.trim();
  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const emailTo = process.env.DEMO_TO_EMAIL?.trim();
  const emailFrom =
    process.env.DEMO_FROM_EMAIL?.trim() ||
    "gCODE HRMS <noreply@gcodetechnologies.com>";

  const tasks: { name: string; run: () => Promise<Response> }[] = [];

  if (webhookUrl) {
    tasks.push({
      name: "webhook",
      run: () =>
        fetch(webhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            event: "hrms.demo_request",
            ...lead,
          }),
          signal: AbortSignal.timeout(5000),
        }),
    });
  }

  if (resendApiKey && emailTo) {
    tasks.push({
      name: "resend",
      run: () =>
        fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${resendApiKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from: emailFrom,
            to: [emailTo],
            reply_to: lead.workEmail,
            subject: `[gCODE HRMS] ${lead.referenceId} — ${lead.organizationName}`,
            html: buildEmailHtml(lead),
          }),
          signal: AbortSignal.timeout(5000),
        }),
    });
  }

  if (tasks.length === 0) {
    process.stdout.write(
      `${JSON.stringify({ event: "hrms.demo_request.logged", ...lead })}\n`,
    );
    return { channels: ["server-log"], failed: [] };
  }

  const results = await Promise.allSettled(tasks.map((task) => task.run()));
  const channels: string[] = [];
  const failed: string[] = [];

  for (let i = 0; i < results.length; i++) {
    const taskName = tasks[i]?.name ?? "unknown";
    const result = results[i];
    if (result?.status === "fulfilled" && result.value.ok) {
      channels.push(taskName);
    } else {
      failed.push(taskName);
    }
  }

  return { channels, failed };
}
