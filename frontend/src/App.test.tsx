import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { App } from "./App";

describe("App", () => {
  it("renders the default API base path", () => {
    render(<App />);

    expect(
      screen.getByRole("heading", {
        name: /fullstack boilerplate frontend/i,
      }),
    ).toBeInTheDocument();
    expect(screen.getByText("/api")).toBeInTheDocument();
  });
});
