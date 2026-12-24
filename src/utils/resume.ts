export const GLOBAL_RESUME_URL = "/Zaid_GenAI_CV.pdf";
export const GCC_RESUME_URL = "/Zaid_GenAI_CV_Gulf_GCC.pdf";

export const GCC_COUNTRIES = new Set(["SA", "AE", "QA", "KW", "BH", "OM"]);
export const GCC_TIMEZONES = new Set([
  "Asia/Dubai",
  "Asia/Riyadh",
  "Asia/Qatar",
  "Asia/Kuwait",
  "Asia/Bahrain",
  "Asia/Muscat",
]);

const CACHE_KEY = "resume_country_code";
const CACHE_TTL = 86_400_000; // 24 hours

export function getResumeUrlForCountry(country?: string | null): string {
  if (country && GCC_COUNTRIES.has(country.toUpperCase())) {
    return GCC_RESUME_URL;
  }
  return GLOBAL_RESUME_URL;
}

export function isGccTimezone(timeZone?: string): boolean {
  try {
    const tz = timeZone ?? Intl.DateTimeFormat().resolvedOptions().timeZone;
    return Boolean(tz && GCC_TIMEZONES.has(tz));
  } catch {
    return false;
  }
}

export function getResumeUrlOverride(search = window.location.search): string | null {
  try {
    const region = new URLSearchParams(search).get("region")?.toLowerCase();
    if (region === "gcc" || region === "gulf" || region === "uae") {
      return GCC_RESUME_URL;
    }
    if (region === "global" || region === "india") {
      return GLOBAL_RESUME_URL;
    }
  } catch {
    // ignore invalid query strings
  }
  return null;
}

function readCachedCountry(): string | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { country?: string; timestamp?: number };
    if (parsed.country && parsed.timestamp && Date.now() - parsed.timestamp < CACHE_TTL) {
      return parsed.country;
    }
  } catch {
    try {
      localStorage.removeItem(CACHE_KEY);
    } catch {
      // storage unavailable
    }
  }
  return null;
}

function writeCachedCountry(country: string): void {
  try {
    localStorage.setItem(
      CACHE_KEY,
      JSON.stringify({ country: country.toUpperCase(), timestamp: Date.now() })
    );
  } catch {
    // storage unavailable (private mode / quota)
  }
}

async function fetchJsonWithTimeout(
  url: string,
  timeoutMs = 3000
): Promise<Record<string, unknown> | null> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) return null;
    return (await res.json()) as Record<string, unknown>;
  } catch {
    return null;
  } finally {
    window.clearTimeout(timer);
  }
}

export async function detectCountryCode(
  fetchImpl: typeof fetchJsonWithTimeout = fetchJsonWithTimeout
): Promise<string | null> {
  const providers: Array<{ url: string; field: string }> = [
    { url: "https://api.country.is/", field: "country" },
    { url: "https://ipwho.is/", field: "country_code" },
    { url: "https://get.geojs.io/v1/ip/country.json", field: "country" },
  ];

  for (const provider of providers) {
    const data = await fetchImpl(provider.url);
    const code = data?.[provider.field];
    if (typeof code === "string" && code.length === 2) {
      return code.toUpperCase();
    }
  }
  return null;
}

export function getInitialResumeUrl(): string {
  const override = getResumeUrlOverride();
  if (override) return override;

  const cached = readCachedCountry();
  if (cached) return getResumeUrlForCountry(cached);

  return isGccTimezone() ? GCC_RESUME_URL : GLOBAL_RESUME_URL;
}

export async function resolveResumeUrl(): Promise<string> {
  const override = getResumeUrlOverride();
  if (override) return override;

  const cached = readCachedCountry();
  if (cached) return getResumeUrlForCountry(cached);

  const country = await detectCountryCode();
  if (country) {
    writeCachedCountry(country);
    return getResumeUrlForCountry(country);
  }

  return isGccTimezone() ? GCC_RESUME_URL : GLOBAL_RESUME_URL;
}
