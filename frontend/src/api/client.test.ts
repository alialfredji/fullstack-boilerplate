import { describe, expect, it } from "vitest";
import { buildApiUrl, DEFAULT_API_BASE_URL, getApiBaseUrl } from "./client";

describe("getApiBaseUrl", () => {
  it("defaults to the same-origin API route", () => {
    expect(getApiBaseUrl(undefined)).toBe(DEFAULT_API_BASE_URL);
    expect(getApiBaseUrl("")).toBe(DEFAULT_API_BASE_URL);
    expect(getApiBaseUrl("   ")).toBe(DEFAULT_API_BASE_URL);
  });

  it("uses a configured absolute API origin without a trailing slash", () => {
    expect(getApiBaseUrl("https://api.example.com/")).toBe(
      "https://api.example.com",
    );
  });
});

describe("buildApiUrl", () => {
  it("joins the default API base path with relative paths", () => {
    expect(buildApiUrl("users", DEFAULT_API_BASE_URL)).toBe("/api/users");
    expect(buildApiUrl("/users/42", DEFAULT_API_BASE_URL)).toBe(
      "/api/users/42",
    );
  });

  it("preserves query strings and nested configured API paths", () => {
    expect(
      buildApiUrl("/users/42?include=roles", "https://api.example.com/v1/"),
    ).toBe("https://api.example.com/v1/users/42?include=roles");
  });

  it("does not duplicate slashes when the API base is the origin root", () => {
    expect(buildApiUrl("/users/42", "/")).toBe("/users/42");
  });

  it("returns the API base path for an empty resource path", () => {
    expect(buildApiUrl("", "/api/")).toBe(DEFAULT_API_BASE_URL);
    expect(buildApiUrl("/", "/api/")).toBe(DEFAULT_API_BASE_URL);
  });
});
