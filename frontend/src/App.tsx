import { buildApiUrl } from "./api/client";

export function App() {
  const apiBaseUrl = buildApiUrl("");

  return (
    <main className="app-shell">
      <section className="hero" aria-labelledby="app-title">
        <p className="eyebrow">React + Vite + TypeScript</p>
        <h1 id="app-title">Fullstack boilerplate frontend</h1>
        <p>
          API calls are routed through <code>{apiBaseUrl}</code> by default,
          with deployments able to override the base URL when needed.
        </p>
      </section>
    </main>
  );
}
