import type { Tone } from "../../shared/tones";

export const notes = [
  {
    id: "plain-files",
    text: "Keep my-ideas.md in the project folder so the release script can read it. My shopping list can stay in iCloud Drive.",
    when: "Today at 9:41 AM",
    updated: 4,
    created: 2,
    tone: null,
    path: "~/Documents/my-project/my-ideas.md",
  },
  {
    id: "formatting",
    text: "There are no formatting tools, and that's on purpose. Once you start formatting, you're already processing the information, and RAMnotes is for the moment before that.",
    when: "Today at 8:07 AM",
    updated: 3,
    created: 4,
    tone: "yellow",
    path: "",
  },
  {
    id: "scroll",
    text: "Don't like shortcuts? No problem, scroll over the menu bar.",
    when: "Yesterday at 6:52 PM",
    updated: 2,
    created: 1,
    tone: "blue",
    path: "",
  },
  {
    id: "bookkeeping",
    text: "The tedious part of maintaining a knowledge base is not the reading or the thinking — it's the bookkeeping.",
    when: "Yesterday at 11:18 AM",
    updated: 1,
    created: 3,
    tone: "green",
    path: "",
  },
] as const satisfies ReadonlyArray<Record<string, unknown> & { tone: Tone | null }>;

export const OPEN = "bookkeeping";
export const SELECTED = "bookkeeping";

export const sorts = [
  { id: "updated-desc", name: "Recently updated" },
  { id: "updated-asc", name: "Oldest updated first" },
  { id: "created-desc", name: "Recently created" },
  { id: "created-asc", name: "Oldest created first" },
  { id: "text-asc", name: "A–Z" },
  { id: "text-desc", name: "Z–A" },
] as const;

export const startCallouts = [
  { anchor: "custom-folder", label: "Note in a custom folder", all: false },
  { anchor: "default-folder", label: "Note in the default folder", all: false },
] as const;
export const endCallouts = [
  { anchor: "tint", label: "A color for each note", all: true },
  { anchor: "move", label: "Move a note any time", all: false },
] as const;

export type Note = (typeof notes)[number];
export type CalloutAnchor = (typeof startCallouts | typeof endCallouts)[number]["anchor"];
