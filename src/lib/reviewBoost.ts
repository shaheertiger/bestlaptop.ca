import type { Laptop } from "./types";
import { formatCAD } from "./scoring";
import { displayPrice, hasCurrentPrice, priceCell, priceText, RECORDED_LABEL } from "./price";
import type { ReviewBoost } from "@/data/reviewBoosts";

// Copy for reviews in striking distance. Every number comes from laptops.ts
// (our test data). Prices go through src/lib/price.ts: a price appears in a title
// only when it was checked this week; otherwise it is labelled "at time of testing".

const name = (l: Laptop) => `${l.brand} ${l.model}`;

/** Cheapest in-stock Canadian retailer, excluding Amazon (Amazon prices may only be shown live from its API). */
export function cheapestRetailer(l: Laptop) {
  const stocked = l.retailers.filter((r) => r.inStock && !r.name.startsWith("Amazon"));
  const pool = stocked.length ? stocked : l.retailers;
  return pool.slice().sort((a, b) => a.price - b.price)[0];
}

export function boostTitle(l: Laptop, b: ReviewBoost, kind: "review" | "test-results" = "review"): string {
  const label = kind === "review" ? "Review" : "Test Results";
  return `${name(l)} ${label} (Canada): ${b.verdict}${hasCurrentPrice(l) ? `, ${formatCAD(displayPrice(l))}` : ""}`;
}

/** First two sentences: the verdict and who should buy it, then the CAD price, where, and when. */
export function boostLede(l: Laptop): [string, string] {
  const first = l.verdict.split(/(?<=\.)\s/)[0];
  const r = cheapestRetailer(l);
  const where = hasCurrentPrice(l) ? priceText(l) : `${formatCAD(displayPrice(l))} CAD${r ? ` at ${r.name}` : ""} ${RECORDED_LABEL}`;
  const second = `It scored ${l.overall.toFixed(1)}/10 in our testing and is best for ${l.bestFor.toLowerCase()}; price: ${where}.`;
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
    ["Price (CAD)", `${priceText(l)}; MSRP ${formatCAD(l.msrp)}`],
  ];
}

/** Rows for the "{Model} vs {rival}" table: label, this laptop, rival, which is better. */
export function rivalRows(l: Laptop, r: Laptop): { label: string; a: string; b: string; win: "a" | "b" | "tie" }[] {
  const cmp = (x: number, y: number, higher = true): "a" | "b" | "tie" => (x === y ? "tie" : (x > y) === higher ? "a" : "b");
  return [
    { label: "Overall score", a: `${l.overall.toFixed(1)}/10`, b: `${r.overall.toFixed(1)}/10`, win: cmp(l.overall, r.overall) },
    { label: "Price (CAD)", a: priceCell(l), b: priceCell(r), win: cmp(displayPrice(l), displayPrice(r), false) },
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
  const lp = displayPrice(l), rp = displayPrice(r);
  const when = hasCurrentPrice(l) && hasCurrentPrice(r) ? "at current prices" : RECORDED_LABEL;
  const better = l.overall === r.overall ? null : l.overall > r.overall ? l : r;
  const priceLine =
    lp === rp ? `Both cost ${formatCAD(lp)} CAD ${when}.` : `The ${lp < rp ? b.queryName : b.rivalQueryName} was ${formatCAD(Math.abs(lp - rp))} cheaper ${when}.`;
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
  const others = l.retailers.filter((x) => x !== ret && !x.name.startsWith("Amazon")).map((x) => `${x.name} (${formatCAD(x.price)}${x.inStock ? "" : ", out of stock"})`);
  const gaming = l.gpuType === "Discrete";
  return [
    {
      q: `Is the ${q} worth it?`,
      a: `${l.verdict.split(/(?<=\.)\s/)[0]} It scored ${l.overall.toFixed(1)}/10 in our testing; price: ${priceText(l)}. Skip it if: ${l.whoShouldSkip}`,
    },
    {
      q: `How much is the ${q} in Canada?`,
      a: hasCurrentPrice(l)
        ? `${priceText(l)}, against an MSRP of ${formatCAD(l.msrp)}. Prices change often, so check the retailer before you buy.`
        : `We recorded it from ${formatCAD(displayPrice(l))} CAD${ret ? ` at ${ret.name}` : ""} ${RECORDED_LABEL}, against an MSRP of ${formatCAD(l.msrp)}.${others.length ? ` Other Canadian retailers then: ${others.join(", ")}.` : ""} We have not re-checked these prices since, so check the retailer for today's price.`,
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
