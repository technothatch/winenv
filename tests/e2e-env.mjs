import { setEnv, getEnv } from "../dist/ops.js";

// End-to-end: set -> get round trip within a single process.
const KEY = "WINENV_E2E";
setEnv(KEY, "roundtrip");
const value = await getEnv(KEY);
if (value !== "roundtrip") {
  throw new Error(`env round-trip failed: ${value}`);
}
delete process.env[KEY];
console.log("E2E OK: winenv set -> get round-trip");
