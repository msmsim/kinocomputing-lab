// The licences: writing CC BY 4.0, code MIT, data CC0, with the files that say
// which is which.

import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const LAB = new URL("..", import.meta.url).pathname;

test("licence files say which licence covers what", () => {
  assert.match(readFileSync(`${LAB}LICENSE`, "utf8"), /^MIT License\n\nCopyright \(c\) 2026 Matthew McDowell-Sweet/);
  const doc = readFileSync(`${LAB}LICENSES.md`, "utf8");
  assert.match(doc, /\*\*Writing\*\*[^\n]*\[CC BY 4\.0\]\(https:\/\/creativecommons\.org\/licenses\/by\/4\.0\/\)/);
  assert.match(doc, /\*\*Code\*\*[^\n]*\[MIT\]\(LICENSE\)/);
  assert.match(doc, /\*\*Data\*\*[^\n]*\[CC0 1\.0\]\(https:\/\/creativecommons\.org\/publicdomain\/zero\/1\.0\/\)/);
  assert.match(readFileSync(`${LAB}README.md`, "utf8"), /\[LICENSES\.md\]\(LICENSES\.md\)/, "the README points at them");
});
