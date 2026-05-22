import { createServer, type Server } from "node:http";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { App } from "./App";

type HealthServerOptions = {
  delayMs?: number;
  statusCode?: number;
};

let server: Server | undefined;

async function startHealthServer({
  delayMs = 0,
  statusCode = 200,
}: HealthServerOptions = {}): Promise<string> {
  server = createServer((request, response) => {
    if (request.url !== "/api/health") {
      response.statusCode = 404;
      response.end();
      return;
    }

    response.statusCode = statusCode;
    response.setHeader("content-type", "application/json");

    const body = statusCode === 200 ? '{"status":"ok"}' : '{"status":"down"}';

    if (delayMs > 0) {
      setTimeout(() => response.end(body), delayMs);
      return;
    }

    response.end(body);
  });

  const activeServer = server;

  await new Promise<void>((resolve) => {
    activeServer.listen(0, "127.0.0.1", resolve);
  });

  const address = activeServer.address();

  if (!address || typeof address === "string") {
    throw new Error("Test health server did not bind to a TCP port.");
  }

  return `http://127.0.0.1:${address.port}/api`;
}

function renderApp() {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
  });

  return render(
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>,
  );
}

afterEach(async () => {
  vi.unstubAllEnvs();

  if (!server) {
    return;
  }

  const activeServer = server;
  server = undefined;

  await new Promise<void>((resolve, reject) => {
    activeServer.close((error) => {
      if (error) {
        reject(error);
        return;
      }

      resolve();
    });
  });
});

describe("App", () => {
  it("renders the backend health loading and success states", async () => {
    const apiBaseUrl = await startHealthServer({ delayMs: 10 });
    vi.stubEnv("VITE_API_BASE_URL", apiBaseUrl);

    renderApp();

    expect(
      screen.getByRole("heading", {
        name: /fullstack boilerplate frontend/i,
      }),
    ).toBeInTheDocument();
    expect(screen.getByText(apiBaseUrl)).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent(
      "Checking backend API status...",
    );

    expect(
      await screen.findByText((_, element) => {
        return element?.textContent === "Backend API status: ok";
      }),
    ).toBeInTheDocument();
  });

  it("renders an error state when the backend health request fails", async () => {
    const apiBaseUrl = await startHealthServer({ statusCode: 503 });
    vi.stubEnv("VITE_API_BASE_URL", apiBaseUrl);

    renderApp();

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Backend API status unavailable.",
    );
  });
});
