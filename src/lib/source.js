/**
 * Where a visitor came from, as one of a short list of names.
 *
 * Only these names are ever stored, so nobody can fill the counts with made-up
 * sources, and no full address of the page a visitor came from is kept.
 */
export const SOURCE_COOKIE = "lespa_from";

const SOURCES = {
  google: ["Google", /(^|\.)google\.[a-z.]+$|googlequicksearchbox/],
  search: ["Other search engines", /(^|\.)(bing\.com|duckduckgo\.com|yahoo\.com|ecosia\.org|yandex\.[a-z]+|search\.brave\.com)$/],
  ai: ["AI assistants", /(^|\.)(chatgpt\.com|openai\.com|claude\.ai|perplexity\.ai|gemini\.google\.com|copilot\.microsoft\.com)$/],
  whatsapp: ["WhatsApp", /(^|\.)(whatsapp\.com|wa\.me)$|^com\.whatsapp/],
  facebook: ["Facebook", /(^|\.)(facebook\.com|fb\.com|fb\.me|messenger\.com)$|^com\.facebook/],
  instagram: ["Instagram", /(^|\.)instagram\.com$|^com\.instagram/],
  tiktok: ["TikTok", /(^|\.)tiktok\.com$|^com\.zhiliaoapp/],
  linkedin: ["LinkedIn", /(^|\.)(linkedin\.com|lnkd\.in)$|^com\.linkedin/],
  x: ["X", /(^|\.)(twitter\.com|x\.com|t\.co)$|^com\.twitter/],
  youtube: ["YouTube", /(^|\.)(youtube\.com|youtu\.be)$/],
  telegram: ["Telegram", /(^|\.)(telegram\.org|t\.me)$|^org\.telegram/],
  pinterest: ["Pinterest", /(^|\.)(pinterest\.[a-z.]+|pin\.it)$|^com\.pinterest/],
  github: ["GitHub", /(^|\.)github\.com$/],
  other: ["Other websites", null],
  direct: ["Direct or unknown", null],
};

export const isSource = (key) => Object.hasOwn(SOURCES, key);

export const sourceLabel = (key) => (isSource(key) ? SOURCES[key][0] : key);

/** The source for a referring address, or null if it is empty or this site itself. */
export function sourceFromReferrer(referrer, ownHost) {
  let host;
  try {
    host = new URL(referrer).hostname.toLowerCase();
  } catch {
    return null;
  }
  const bare = (name) => name.replace(/^www\./, "");
  if (!host || bare(host) === bare(ownHost)) return null;
  // Gemini is on a google.com address, so assistants are checked before Google.
  if (SOURCES.ai[1].test(host)) return "ai";
  return Object.keys(SOURCES).find((key) => SOURCES[key][1]?.test(host)) ?? "other";
}

/** The source named in a shared link, such as ?utm_source=whatsapp. */
export function sourceFromParams(params) {
  const named = params.get("utm_source")?.trim().toLowerCase();
  if (!named) return null;
  return isSource(named) ? named : (sourceFromReferrer(`https://${named}`, "") ?? "other");
}
