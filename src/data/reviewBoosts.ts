// Reviews ranking in "striking distance" (Google positions ~7–20, GSC Nov 27–Dec 3, 2026).
// Each entry adds a click-focused title, a named rival for the "{Model} vs {rival}"
// section, and the name searchers actually type (used in FAQ wording).
//
// Rules for `verdict`: 3–5 words, and it must stay true against our own test data
// (e.g. "Our Top-Scoring Laptop" = highest overall score in laptops.ts). Re-check
// these whenever scores or the line-up change.

/** Date the boosted reviews were last edited, for sitemap lastmod. */
export const REVIEW_BOOSTS_UPDATED = "2026-12-04";

export interface ReviewBoost {
  /** Short verdict used in the <title>: "{Model} Review (Canada): {verdict}, {price}". */
  verdict: string;
  /** Laptop id of the main rival, for the "vs" section and FAQ. */
  rival: string;
  /** Name as searched (from Search Console queries), used in FAQ questions. */
  queryName: string;
  /** Rival name as searched. */
  rivalQueryName: string;
  /** Also retitle the /test-results page (only where that page, not the review, is the one ranking). */
  testResultsTitle?: boolean;
}

export const reviewBoosts: Record<string, ReviewBoost> = {
  // #7.5, "hp omen transcend 14" #11.9
  "hp-omen-transcend-14-2026": { verdict: "Compact RTX 5070 Gaming", rival: "razer-blade-14-2025", queryName: "HP OMEN Transcend 14", rivalQueryName: "Razer Blade 14" },
  // #8.9, "lg gram pro" #8.8 — lightest of the five 16-inch laptops we tested (1.29 kg)
  "lg-gram-pro-16-2025": { verdict: "Lightest 16-Inch We've Tested", rival: "apple-macbook-air-15-m4", queryName: "LG gram Pro 16", rivalQueryName: "MacBook Air 15" },
  // test-results page #9.2 — 9.0/10 is the highest overall score in our data
  "apple-macbook-pro-14-m4-pro": { verdict: "Our Top-Scoring Laptop", rival: "apple-macbook-air-15-m4", queryName: "MacBook Pro 14 M4 Pro", rivalQueryName: "MacBook Air 15 M4", testResultsTitle: true },
  // #9.8, "acer swift go 14" #10.9 — highest value sub-score (8.8) of the laptops we tested.
  // No price in the verdict: prices are from testing time (June 2026), not current.
  "acer-swift-go-14-2025": { verdict: "Strong OLED Value Pick", rival: "asus-zenbook-14-oled-2025", queryName: "Acer Swift Go 14", rivalQueryName: "ASUS Zenbook 14 OLED" },
  // #10
  "framework-laptop-13-2025": { verdict: "Built to Repair and Upgrade", rival: "apple-macbook-air-13-m4", queryName: "Framework Laptop 13", rivalQueryName: "MacBook Air 13" },
  // #10.4, "galaxy book 5 pro" #6.1
  "samsung-galaxy-book5-pro-2025": { verdict: "Thin, Light AMOLED Ultrabook", rival: "asus-zenbook-14-oled-2025", queryName: "Samsung Galaxy Book5 Pro 14", rivalQueryName: "ASUS Zenbook 14 OLED" },
  // #13, "lenovo yoga 9i" #10.8 — highest-scoring 2-in-1 we tested (8.2 vs 8.0 Spectre x360)
  "lenovo-yoga-9i-2026": { verdict: "Our Top-Rated 2-in-1", rival: "hp-spectre-x360-14-2025", queryName: "Lenovo Yoga 9i 2-in-1", rivalQueryName: "HP Spectre x360 14" },
  // #14.8, "dell xps" #15.3 — wording from our own verdict ("the Windows laptop to beat")
  "dell-xps-14-2026": { verdict: "The Windows Laptop to Beat", rival: "apple-macbook-pro-14-m4-pro", queryName: "Dell XPS 14", rivalQueryName: "MacBook Pro 14" },
  // #19.3, "hp spectre x360 canada" #9
  "hp-spectre-x360-14-2025": { verdict: "Polished OLED 2-in-1", rival: "lenovo-yoga-9i-2026", queryName: "HP Spectre x360 14", rivalQueryName: "Lenovo Yoga 9i" },
};

export function getReviewBoost(id: string): ReviewBoost | undefined {
  return reviewBoosts[id];
}
