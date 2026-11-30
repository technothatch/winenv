import { describe, it, expect, beforeEach, afterEach } from "vitest";
import { getEnv, getEnvSync, setEnv } from "../src/ops.js";

describe("winenv ops", () => {
  const KEY = "WINENV_TEST_KEY";
  beforeEach(() => {
    delete process.env[KEY];
  });
  afterEach(() => {
    delete process.env[KEY];
  });

  it("getEnv reads a value that was set", async () => {
    setEnv(KEY, "bar");
    await expect(getEnv(KEY)).resolves.toBe("bar");
    delete process.env[KEY];
  });

  it("getEnv returns undefined for unset keys", async () => {
    delete process.env[KEY];
    await expect(getEnv(KEY)).resolves.toBeUndefined();
  });

  it("setEnv writes and getEnvSync reads back", () => {
    setEnv(KEY, "roundtrip");
    expect(getEnvSync(KEY)).toBe("roundtrip");
    delete process.env[KEY];
  });
});
