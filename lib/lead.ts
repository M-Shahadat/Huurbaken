export type Lead = {
  postcode: string;
  houseNumber: string;
  addition: string;
  propertyType: string;
  name: string;
  phone: string;
  email: string;
  message: string;
  locale: string;
  page: string;
};

export const POSTCODE_RE = /^[1-9][0-9]{3}\s?[a-zA-Z]{2}$/;
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function formatPostcode(v: string) {
  const m = v.trim().match(/^([1-9][0-9]{3})\s?([a-zA-Z]{2})$/);
  return m ? `${m[1]} ${m[2].toUpperCase()}` : v.trim();
}

export function phoneDigits(v: string) {
  return v.replace(/\D/g, "").length;
}

/**
 * Sends a lead. In this test version there is no backend: if NEXT_PUBLIC_LEAD_ENDPOINT
 * is set at build time the lead is POSTed there as JSON; otherwise it is kept in this
 * browser's localStorage ("huurbaken-test-leads") so the flow can be tested end to end.
 * Typing the name "test error" simulates a failed request.
 */
export async function submitLead(lead: Lead): Promise<void> {
  const endpoint = process.env.NEXT_PUBLIC_LEAD_ENDPOINT;
  if (endpoint) {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(lead),
    });
    if (!res.ok) throw new Error(`Lead endpoint returned ${res.status}`);
    return;
  }

  await new Promise((r) => setTimeout(r, 900));
  if (lead.name.trim().toLowerCase() === "test error") throw new Error("Simulated network error");
  try {
    const key = "huurbaken-test-leads";
    const list = JSON.parse(localStorage.getItem(key) || "[]");
    list.push({ ...lead, receivedAt: new Date().toISOString() });
    localStorage.setItem(key, JSON.stringify(list));
  } catch {
    /* storage unavailable: fine for a test */
  }
  console.info("[Huurbaken test] lead received", lead);
}

export const isTestMode = !process.env.NEXT_PUBLIC_LEAD_ENDPOINT;
