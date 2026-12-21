import { test } from "node:test";
import assert from "node:assert/strict";
import { extractSignatures, findDrift, findMarkers, renderApiDoc } from "../src/crew.js";

const source = "export function add(a, b) {}\nexport function clamp(v, lo, hi) {}\n// TODO later\n";

test("extractSignatures finds exports", () => {
  assert.deepEqual(
    extractSignatures(source).map((sig) => sig.name),
    ["add", "clamp"],
  );
});

test("findDrift reports missing and stale docs", () => {
  const drift = findDrift(extractSignatures(source), "## add(a, b)\n## subtract(a, b)\n");
  assert.deepEqual(drift.missing, ["clamp"]);
  assert.deepEqual(drift.stale, ["subtract"]);
});

test("renderApiDoc round-trips with zero drift", () => {
  const signatures = extractSignatures(source);
  assert.deepEqual(findDrift(signatures, renderApiDoc(signatures)), { missing: [], stale: [] });
});

test("findMarkers locates TODO lines", () => {
  assert.equal(findMarkers(source)[0].line, 3);
});
