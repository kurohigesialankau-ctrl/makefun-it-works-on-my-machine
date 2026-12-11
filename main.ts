// It Works on My Machine: One Line Excuse
// Writes the excuse line to /output/entry.txt (1-200 chars, UTF-8).
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "It works on my machine \u2014 it only breaks at 3 a.m. in production, when the cache clears and you're the one on call.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
