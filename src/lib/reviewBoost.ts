import type { Laptop } from "./types";
import { formatCAD, lowestPrice } from "./scoring";
import { PRICES_CHECKED, longDate } from "./site";
import type { ReviewBoost } from "@/data/reviewBoosts";

// Copy for reviews in striking distance. Every number comes from laptops.ts
// (our test data) and every price carries the date it was checked.

const name = (l: Laptop) => `${l.brand} ${l.model}`;

/** Cheapest in-stock Canadian retailer (falls back to the first listed). */
export function cheapestRetailer(l: Laptop) {
  const stocked = l.retailers.filter((r) => r.inStock);
  const pool = stocked.length ? stocked : l.retailers;
  return pool.slice().sort((a, b) => a.price - b.price)[0];
}

export function boostTitle(l: Laptop, b: ReviewBoost, kind: "review" | "test-results" = "review"): string {
  const label = kind === "review" ? "Review" : "Test Results";
  return `${name(l)} ${label} (Canada): ${b.verdict}, ${formatCAD(lowestPrice(l))}`;
}

/** First two sentences: the verdict and who should buy it, then the CAD price, where, and when checked. */
export function boostLede(l: Laptop): [string, string] {
  const first = l.verdict.split(/(?<=\.)\s/)[0];
  const r = cheapestRetailer(l);
  const second =
    `It scored ${l.overall.toFixed(1)}/10 in our testing and costs ${formatCAD(lowestPrice(l))} CAD` +
    (r ? ` at ${r.name}` : "") +
    ` (price checked ${longDate(PRICES_CHECKED)}); best for ${l.bestFor.toLowerCase()}.`;
  return [first, second];
}

export function keySpecs(l: Laptop): [string, string][] {
  return [
    ["Processor", l.cpu],
    ["Graphics", l.gpu],
    ["Memory", `${l.ram} GB ${l.ramType}${l.ramUpgradeable ? " (upgradeable)" : " (soldered)"}`],
    ["Storage", `${l.storage} GB ${l.storageType}${l.storageUpgradeable ? " (replaceable)" : ""}`],
    ["Display", `${l.screenSize}-inch ${l.panelType}, ${l.resolution}, ${l.refreshRate} Hz${l.touchscreen ? ", touch" : ""}${l.convertible ? ", 360° hinge" : ""}`],
    ["Weight", `${l.weightKg} kg`],
    ["Dimensions", `${l.dimensions}`],
    ["Battery (our web test)", `${l.test.batteryWebHours} h`],
    ["Ports", l.ports.join(", ")],
    ["Wireless", `${l.wifi}, Bluetooth ${l.bluetooth}`],
    ["Operating system", l.os],
    ["Warranty", l.warranty],
    ["Price (CAD)", `${formatCAD(lowestPrice(l))} (MSRP ${formatCAD(l.msrp)}), checked ${longDate(PRICES_CHECKED)}`],
  ];
}

/** Rows for the "{Model} vs {rival}" table: label, this laptop, rival, which is better. */
export function rivalRows(l: Laptop, r: Laptop): { label: string; a: string; b: string; win: "a" | "b" | "tie" }[] {
  const cmp = (x: number, y: number, higher = true): "a" | "b" | "tie" => (x === y ? "tie" : (x > y) === higher ? "a" : "b");
  return [
    { label: "Overall score", a: `${l.overall.toFixed(1)}/10`, b: `${r.overall.toFixed(1)}/10`, win: cmp(l.overall, r.overall) },
    { label: "Price (CAD)", a: formatCAD(lowestPrice(l)), b: formatCAD(lowestPrice(r)), win: cmp(lowestPrice(l), lowestPrice(r), false) },
    { label: "Battery (web)", a: `${l.test.batteryWebHours} h`, b: `${r.test.batteryWebHours} h`, win: cmp(l.test.batteryWebHours, r.test.batteryWebHours) },
    { label: "Weight", a: `${l.weightKg} kg`, b: `${r.weightKg} kg`, win: cmp(l.weightKg, r.weightKg, false) },
    { label: "Geekbench multi-core", a: l.test.geekbenchMulti.toLocaleString("en-CA"), b: r.test.geekbenchMulti.toLocaleString("en-CA"), win: cmp(l.test.geekbenchMulti, r.test.geekbenchMulti) },
    { label: "Gaming (1080p high avg)", a: `${l.test.gamingFps1080pHigh} FPS`, b: `${r.test.gamingFps1080pHigh} FPS`, win: cmp(l.test.gamingFps1080pHigh, r.test.gamingFps1080pHigh) },
    { label: "Brightness", a: `${l.test.brightnessNits} nits`, b: `${r.test.brightnessNits} nits`, win: cmp(l.test.brightnessNits, r.test.brightnessNits) },
    { label: "Display", a: `${l.screenSize}" ${l.panelType}`, b: `${r.screenSize}" ${r.panelType}`, win: "tie" },
    { label: "Warranty", a: l.warranty, b: r.warranty, win: "tie" },
  ];
}

export function rivalSummary(l: Laptop, r: Laptop, b: ReviewBoost): string {
  const lp = lowestPrice(l), rp = lowestPrice(r);
  const better = l.overall === r.overall ? null : l.overall > r.overall ? l : r;
  const priceLine =
    lp === rp ? `Both cost ${formatCAD(lp)} CAD.` : `The ${lp < rp ? b.queryName : b.rivalQueryName} is ${formatCAD(Math.abs(lp - rp))} cheaper (prices checked ${longDate(PRICES_CHECKED)}).`;
  const scoreLine = better
    ? `The ${better.id === l.id ? b.queryName : b.rivalQueryName} scores higher overall (${better.overall.toFixed(1)} vs ${(better.id === l.id ? r : l).overall.toFixed(1)}).`
    : `They tie at ${l.overall.toFixed(1)}/10 overall.`;
  const batt = l.test.batteryWebHours === r.test.batteryWebHours ? "" : ` The ${l.test.batteryWebHours > r.test.batteryWebHours ? b.queryName : b.rivalQueryName} lasts longer on battery (${Math.max(l.test.batteryWebHours, r.test.batteryWebHours)} h vs ${Math.min(l.test.batteryWebHours, r.test.batteryWebHours)} h).`;
  return `${scoreLine} ${priceLine}${batt}`;
}

/** 6 FAQ entries phrased the way people search (Search Console query wording). */
export function boostFaq(l: Laptop, r: Laptop, b: ReviewBoost): { q: string; a: string }[] {
  const q = b.queryName;
  const ret = cheapestRetailer(l);
  const checked = longDate(PRICES_CHECKED);
  const others = l.retailers.filter((x) => x !== ret).map((x) => `${x.name} (${formatCAD(x.price)}${x.inStock ? "" : ", out of stock"})`);
  const gaming = l.gpuType === "Discrete";
  return [
    {
      q: `Is the ${q} worth it?`,
      a: `${l.verdict.split(/(?<=\.)\s/)[0]} It scored ${l.overall.toFixed(1)}/10 in our testing and costs ${formatCAD(lowestPrice(l))} CAD (checked ${checked}). Skip it if: ${l.whoShouldSkip}`,
    },
    {
      q: `How much is the ${q} in Canada?`,
      a: `The lowest price we recorded is ${formatCAD(lowestPrice(l))} CAD${ret ? ` at ${ret.name}` : ""}, against an MSRP of ${formatCAD(l.msrp)} (prices checked ${checked}).${others.length ? ` Other Canadian retailers: ${others.join(", ")}.` : ""} Prices change often, so check the retailer before you buy.`,
    },
    {
      q: `${q} vs ${b.rivalQueryName}: which is better?`,
      a: `${rivalSummary(l, r, b)} Choose the ${q} for ${l.bestFor.toLowerCase()}; choose the ${b.rivalQueryName} for ${r.bestFor.toLowerCase()}.`,
    },
    {
      q: `How long does the ${q} battery last?`,
      a: `${l.test.batteryWebHours} hours of web browsing and ${l.test.batteryVideoHours} hours of video playback in our fixed-brightness tests. It charged to 80% in ${l.test.chargeTo80Minutes} minutes.`,
    },
    {
      q: `What warranty does the ${q} have in Canada?`,
      a: `The ${q} comes with a ${l.warranty.charAt(0).toLowerCase() + l.warranty.slice(1)} warranty from ${l.brand}. Retailers such as Best Buy Canada sell their own protection plans separately; compare the cost against the manufacturer's extended warranty before you add one.`,
    },
    gaming
      ? {
          q: `Is the ${q} good for gaming?`,
          a: `Yes. With the ${l.gpu} it averaged ${l.test.gamingFps1080pHigh} FPS across our 1080p high gaming suite. Under load it measured ${l.test.loadNoiseDb} dB and ${l.test.keyboardTempLoadC}°C on the keyboard surface.`,
        }
      : {
          q: `How heavy is the ${q}?`,
          a: `The ${q} weighs ${l.weightKg} kg and measures ${l.dimensions}.`,
        },
  ];
}
