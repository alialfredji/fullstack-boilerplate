import { describe, expect, it } from "vitest";
import { loadConfig } from "./config.js";

describe("loadConfig", () => {
  it("uses safe defaults", () => {
    expect(loadConfig({})).toEqual({
      host: "0.0.0.0",
      logLevel: "info",
      port: 3000,
    });
  });

  it("parses supported environment overrides", () => {
    expect(
      loadConfig({ HOST: "127.0.0.1", LOG_LEVEL: "debug", PORT: "8080" }),
    ).toEqual({
      host: "127.0.0.1",
      logLevel: "debug",
      port: 8080,
    });
  });

  it.each(["0", "65536", "abc"])("rejects invalid PORT=%s", (PORT) => {
    expect(() => loadConfig({ PORT })).toThrow(
      "PORT must be an integer from 1 through 65535",
    );
  });

  it("rejects an unsupported LOG_LEVEL", () => {
    expect(() => loadConfig({ LOG_LEVEL: "verbose" })).toThrow(
      "LOG_LEVEL must be one of",
    );
  });
});
