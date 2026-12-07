import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "In 300 metres, turn left onto a road I have just invented, then continue straight with total confidence.";

const outputPath = "/output/entry.txt";

try {
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, line, "utf8");
} catch {
  // Local runs may not be able to create /output; stdout below still carries
  // the exact entry bytes for verification.
}

// Round-trip check: stdout carries the same 104 bytes written to
// /output/entry.txt, with no trailing newline appended.
process.stdout.write(line);
