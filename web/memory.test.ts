import assert from "node:assert/strict";
import { test } from "node:test";
import type { MemoryNoteMeta } from "./api.ts";
import { filterNotes } from "./memoryfilter.ts";

const note = (name: string, description: string, mtimeMs = 0): MemoryNoteMeta => ({ name, file: `${name}.md`, description, type: "project", updated: null, source: null, project: null, mtimeMs, bytes: 0 });

test("Memory search: every word must match, newest first", () => {
  const notes = [note("deploy", "How we ship the app", 1), note("standup", "Daily meeting notes", 2), note("ship-log", "Release notes", 3)];
  assert.deepEqual(filterNotes(notes, "notes").map((n) => n.name), ["ship-log", "standup"]);
  assert.deepEqual(filterNotes(notes, "SHIP app").map((n) => n.name), ["deploy"]);
  assert.deepEqual(filterNotes(notes, "  ").map((n) => n.name), ["ship-log", "standup", "deploy"]);
});

test("Memory search: a Turkish İ or ı in a note matches a plain i, and the other way round", () => {
  const notes = [note("istanbul-office", "İstanbul office address"), note("colors", "Kırmızı is the brand red")];
  for (const q of ["istanbul", "İstanbul", "ISTANBUL", "ıstanbul", "istanbul address"]) assert.deepEqual(filterNotes(notes, q).map((n) => n.name), ["istanbul-office"], q);
  assert.deepEqual(filterNotes(notes, "kirmizi").map((n) => n.name), ["colors"]);
});
