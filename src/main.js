import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineHarness } from "@future-agi/omega-sdk";
import { NightCrew } from "./crew.js";

const here = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.join(here, "..");
const cycleSeconds = Number(process.env.CYCLE_SECONDS ?? 300);
const maxCycles = process.env.MAX_CYCLES ? Number(process.env.MAX_CYCLES) : Infinity;

const harness = await defineHarness({
  name: "night-janitor",
  rootDir: path.join(rootDir, ".omega", "night-janitor"),
  sandbox: "local",
}).start();

try {
  const crew = new NightCrew({
    rootDir,
    targetDir: path.join(rootDir, "target"),
    harness,
    cycleSeconds,
    maxCycles,
  });
  await crew.run();
} finally {
  await harness.stop();
}
