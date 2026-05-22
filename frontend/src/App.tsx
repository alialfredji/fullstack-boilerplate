import { useQuery } from "@tanstack/react-query";
import { buildApiUrl } from "./api/client";
import { fetchHealth } from "./api/health";

export function App() {
  const apiBaseUrl = buildApiUrl("");
  const healthQuery = useQuery({
    queryKey: ["health"],
    queryFn: fetchHealth,
  });

  return (
    <main className="app-shell">
      <section className="hero" aria-labelledby="app-title">
        <p className="eyebrow">React + Vite + TypeScript</p>
        <h1 id="app-title">Fullstack boilerplate frontend</h1>
        <p>
          API calls are routed through <code>{apiBaseUrl}</code> by default,
          with deployments able to override the base URL when needed.
        </p>

        <section aria-labelledby="api-status-title">
          <h2 id="api-status-title">Backend API status</h2>
          {healthQuery.isPending ? (
            <p role="status">Checking backend API status...</p>
          ) : null}
          {healthQuery.isError ? (
            <p role="alert">Backend API status unavailable.</p>
          ) : null}
          {healthQuery.isSuccess ? (
            <p>
              Backend API status: <strong>{healthQuery.data.status}</strong>
            </p>
          ) : null}
        </section>
      </section>
    </main>
  );
}
