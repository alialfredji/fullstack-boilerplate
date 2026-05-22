import { apiFetch } from "./client";

export type HealthResponse = {
  status: "ok";
};

export async function fetchHealth(): Promise<HealthResponse> {
  const response = await apiFetch("health");

  if (!response.ok) {
    throw new Error("Failed to load backend health.");
  }

  return (await response.json()) as HealthResponse;
}
