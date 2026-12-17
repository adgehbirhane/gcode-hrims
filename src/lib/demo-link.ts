export const DEMO_FORM_HASH = "demo-request-form";
export const DEMO_CONTACT_HREF = `/contact#${DEMO_FORM_HASH}`;

export interface DemoContactLinkOptions {
  focus?: readonly string[];
  mode?: "demo" | "quote";
}

/**
 * Builds the internal Contact Us href targeting the `#demo-request-form`
 * section anchor, preserving optional focus scope and mode parameters.
 */
export function buildDemoContactHref(options?: DemoContactLinkOptions): string {
  const params = new URLSearchParams();
  if (options?.mode === "quote") {
    params.set("mode", "quote");
  }

  const seen = new Set<string>();
  for (const item of options?.focus ?? []) {
    const normalized = item.trim();
    if (normalized && !seen.has(normalized)) {
      seen.add(normalized);
      params.append("focus", normalized);
    }
  }

  const query = params.toString();
  return query ? `/contact?${query}#${DEMO_FORM_HASH}` : DEMO_CONTACT_HREF;
}
