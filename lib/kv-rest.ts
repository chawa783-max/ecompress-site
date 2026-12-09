// Client REST minimal pour Upstash (sans SDK) — partagé par produits, réglages, commandes.
function kvEnv(): { url: string; token: string } | null {
  // Compatible Vercel KV natif ET intégration Upstash Redis du marketplace
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;
  return { url: url.replace(/\/$/, ""), token };
}

export async function kvGet<T>(key: string): Promise<T | null> {
  const env = kvEnv();
  if (!env) return null;
  try {
    const r = await fetch(`${env.url}/get/${encodeURIComponent(key)}`, {
      headers: { Authorization: `Bearer ${env.token}` },
      cache: "no-store",
    });
    if (!r.ok) return null;
    const j = await r.json();
    if (j == null || j.result == null) return null;
    const raw = typeof j.result === "string" ? j.result : JSON.stringify(j.result);
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

export async function kvSet(key: string, value: unknown): Promise<boolean> {
  const env = kvEnv();
  if (!env) return false;
  try {
    const r = await fetch(`${env.url}/set/${encodeURIComponent(key)}`, {
      method: "POST",
      headers: { Authorization: `Bearer ${env.token}`, "Content-Type": "application/json" },
      body: JSON.stringify(value),
    });
    return r.ok;
  } catch {
    return false;
  }
}

export function kvConfigured(): boolean {
  return !!kvEnv();
}
