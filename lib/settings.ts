import { kvGet, kvSet } from "./kv-rest";
import { MERCHANT } from "./boutique";

export type Settings = {
  merchants: { bankily: string; masrvi: string; sedad: string; click: string };
  feeCentre: number;
  feePeri: number;
  announcement: string;
};

const KEY = "ecompress:settings";

export const DEFAULT_SETTINGS: Settings = {
  merchants: { ...MERCHANT },
  feeCentre: 100,
  feePeri: 200,
  announcement: "",
};

export async function getSettings(): Promise<Settings> {
  try {
    const s = await kvGet<Settings>(KEY);
    if (s && typeof s === "object") return { ...DEFAULT_SETTINGS, ...s, merchants: { ...DEFAULT_SETTINGS.merchants, ...(s.merchants || {}) } };
  } catch {}
  return DEFAULT_SETTINGS;
}

export async function saveSettings(s: Settings): Promise<void> {
  await kvSet(KEY, s);
}

export function sanitizeSettings(b: unknown): Settings | null {
  if (!b || typeof b !== "object") return null;
  const o = b as Record<string, unknown>;
  const num = (v: unknown, fb: number) => {
    const n = Number(v);
    return Number.isFinite(n) && n >= 0 ? Math.round(n) : fb;
  };
  const str = (v: unknown) => String(v ?? "").trim().slice(0, 20);
  const m = (o.merchants ?? {}) as Record<string, unknown>;
  return {
    merchants: {
      bankily: str(m.bankily) || DEFAULT_SETTINGS.merchants.bankily,
      masrvi: str(m.masrvi) || DEFAULT_SETTINGS.merchants.masrvi,
      sedad: str(m.sedad) || DEFAULT_SETTINGS.merchants.sedad,
      click: str(m.click) || DEFAULT_SETTINGS.merchants.click,
    },
    feeCentre: num(o.feeCentre, 100),
    feePeri: num(o.feePeri, 200),
    announcement: String(o.announcement ?? "").trim().slice(0, 200),
  };
}
