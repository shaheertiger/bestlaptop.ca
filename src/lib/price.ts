import type { Laptop } from "./types";
import { formatCAD, lowestPrice } from "./scoring";
import { PRICES_RECORDED, PRICE_CHECK_MAX_AGE_DAYS, longDate, monthYearOf } from "./site";

// One place that decides how a laptop's CAD price may be presented.
// - Checked: a `priceCheck` on the laptop, verified on a retailer/brand site within
//   PRICE_CHECK_MAX_AGE_DAYS of the build. May appear in titles, labelled "checked {date}".
// - Otherwise: the price recorded at testing time. Never in titles, never called current,
//   always labelled "at time of testing (June 2026)".

const DAY = 86_400_000;

/** Build date, so "checked this week" is judged when the page is generated. */
const today = () => new Date();

export function hasCurrentPrice(l: Laptop): boolean {
  if (!l.priceCheck) return false;
  const age = (today().getTime() - new Date(l.priceCheck.date + "T12:00:00Z").getTime()) / DAY;
  return age <= PRICE_CHECK_MAX_AGE_DAYS;
}

/** The price to show: the checked price when current, else the price recorded at testing. */
export function displayPrice(l: Laptop): number {
  return l.priceCheck && hasCurrentPrice(l) ? l.priceCheck.price : lowestPrice(l);
}

export const RECORDED_LABEL = `at time of testing (${monthYearOf(PRICES_RECORDED)})`;

/** "$1,799 CAD at Apple Canada (checked December 4, 2026)" or "$1,349 CAD at time of testing (June 2026)". */
export function priceText(l: Laptop): string {
  if (l.priceCheck && hasCurrentPrice(l)) {
    return `${formatCAD(l.priceCheck.price)} CAD at ${l.priceCheck.retailer} (checked ${longDate(l.priceCheck.date)})`;
  }
  return `${formatCAD(lowestPrice(l))} CAD ${RECORDED_LABEL}`;
}

/** Compact form for table cells: "$1,799 (checked Dec 4)" / "$1,349 (June 2026)". */
export function priceCell(l: Laptop): string {
  if (l.priceCheck && hasCurrentPrice(l)) {
    const d = new Date(l.priceCheck.date + "T12:00:00Z").toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
    return `${formatCAD(l.priceCheck.price)} (checked ${d})`;
  }
  return `${formatCAD(lowestPrice(l))} (${monthYearOf(PRICES_RECORDED)})`;
}

/** Note for tables that mix checked and recorded prices. */
export const PRICE_TABLE_NOTE = `CAD. "Checked" prices were verified on the retailer's site on that date; other prices were recorded at time of testing (${monthYearOf(PRICES_RECORDED)}) and may have changed.`;

/** "From $X" is allowed in a title only when every price it covers was checked this week. */
export function titlePriceFrom(models: Laptop[]): string | null {
  if (!models.length || !models.every(hasCurrentPrice)) return null;
  return formatCAD(Math.min(...models.map(displayPrice)));
}

/** For use inside parentheses: "$1,799 CAD, checked Dec 4, 2026" / "$2,299 CAD at time of testing, June 2026". */
export function priceInline(l: Laptop): string {
  if (l.priceCheck && hasCurrentPrice(l)) return `${formatCAD(l.priceCheck.price)} CAD, checked ${longDate(l.priceCheck.date)}`;
  return `${formatCAD(lowestPrice(l))} CAD at time of testing, ${monthYearOf(PRICES_RECORDED)}`;
}
