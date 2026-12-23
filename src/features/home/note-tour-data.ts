import type { Tone } from "../../shared/tones";

export { tones } from "../../shared/tones";
export const sizes = ["--fs-s", "--fs-m", "--fs-l", "--fs-xl"] as const;
export const START_TONE: Tone = "blue";

export const callouts = [
  { anchor: "tint", keys: [], tryIt: true },
  { anchor: "size", keys: ["⌘−", "⌘+"], tryIt: true },
  { anchor: "list", keys: ["⌘L"], tryIt: false },
  { anchor: "new", keys: ["⌘N"], tryIt: false },
  { anchor: "trash", keys: ["⌘⌫"], tryIt: false },
] as const;
