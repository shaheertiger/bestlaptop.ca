import type { Laptop } from "@/lib/types";

// Amazon Associates tracking ID. Public by design: it appears in every outbound
// product link and identifies the account a click is credited to.
export const AMAZON_TAG = "sktiger-20";

/**
 * Amazon listing (ASIN) for each reviewed laptop, picked by hand from Creators API
 * search results: a new-condition listing of the same model line. Laptops with no
 * clean match (only renewed units, the wrong generation, or third-party bundles)
 * are left out on purpose and fall back to a search for the exact model name.
 */
const ASINS: Record<string, string> = {
  "lenovo-thinkpad-x1-carbon-gen-12": "B0D2RYV5ZG",
  "apple-macbook-air-15-m4": "B0F5S9NWLX",
  "asus-rog-zephyrus-g14-2025": "B0FCPP5K2R",
  "dell-xps-13-9350": "B0H31RQSDN",
  "asus-chromebook-plus-cx34": "B0D7TS3K65",
  "apple-macbook-pro-14-m4-pro": "B0DLHY2BJ6",
  "dell-xps-16-9640": "B0C54XNX34",
  "samsung-galaxy-book5-pro-2025": "B0F4LSJSJ1",
  "lg-gram-pro-16-2025": "B0F1YZVT9J",
  "razer-blade-14-2025": "B0FP47DNFQ",
  "lenovo-yoga-9i-2026": "B0FTCGYXTM",
  "hp-omen-transcend-14-2026": "B0HB3LP5JK",
  "apple-macbook-air-13-m5": "B0GR1JTFP8",
  "dell-xps-14-2026": "B0GT6C7JNR",
  "hp-omnibook-ultra-14-2026": "B0HM7Z2MF5",
};

/**
 * Outbound Amazon link for a laptop: its product page when we have a verified
 * ASIN, otherwise a search for the exact model. Both carry the tag, so every
 * click is credited.
 */
export function amazonLink(laptop: Pick<Laptop, "id" | "brand" | "model">): string {
  const asin = ASINS[laptop.id];
  if (asin) return `https://www.amazon.com/dp/${asin}?tag=${AMAZON_TAG}&linkCode=ll1`;
  return `https://www.amazon.com/s?k=${encodeURIComponent(`${laptop.brand} ${laptop.model}`)}&tag=${AMAZON_TAG}`;
}
