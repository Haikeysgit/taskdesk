// The Memory page's search box (web/Memory.tsx), kept apart from the page so its test runs without React.
import type { MemoryNoteMeta } from "./api.ts";
import { fold, hasFolded } from "./find.ts";

/** The notes that match the search words (all words, in name, description or type), newest first. İ and ı count as i (`fold`, as in the sidebar search). */
export function filterNotes(notes: MemoryNoteMeta[], q: string): MemoryNoteMeta[] {
  const words = fold(q).split(/\s+/).filter(Boolean);
  const hit = (n: MemoryNoteMeta) => words.every((w) => hasFolded(`${n.name} ${n.description} ${n.type ?? ""}`, w));
  return notes.filter(hit).sort((a, b) => b.mtimeMs - a.mtimeMs);
}
