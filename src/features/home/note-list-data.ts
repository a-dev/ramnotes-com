import type { Tone } from "../../shared/tones";

export const notes = [
  {
    id: "plain-files",
    updated: 4,
    created: 2,
    tone: null,
    path: "~/Documents/my-project/my-ideas.md",
  },
  {
    id: "formatting",
    updated: 3,
    created: 4,
    tone: "yellow",
    path: "",
  },
  {
    id: "scroll",
    updated: 2,
    created: 1,
    tone: "blue",
    path: "",
  },
  {
    id: "bookkeeping",
    updated: 1,
    created: 3,
    tone: "green",
    path: "",
  },
] as const satisfies ReadonlyArray<Record<string, unknown> & { tone: Tone | null }>;

export const OPEN = "bookkeeping";
export const SELECTED = "bookkeeping";

export const sorts = [
  "updated-desc",
  "updated-asc",
  "created-desc",
  "created-asc",
  "text-asc",
  "text-desc",
] as const;

export const startCallouts = [
  { anchor: "custom-folder", all: false },
  { anchor: "default-folder", all: false },
] as const;
export const endCallouts = [
  { anchor: "tint", all: true },
  { anchor: "move", all: false },
] as const;

export type Note = (typeof notes)[number];
export type CalloutAnchor = (typeof startCallouts | typeof endCallouts)[number]["anchor"];
