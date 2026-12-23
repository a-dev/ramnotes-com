/** Note tints in the order of the app menu. */
export const tones = ["none", "gray", "blue", "green", "yellow", "red", "purple"] as const;

export type Tone = (typeof tones)[number];
