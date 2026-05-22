const SLASH_CODE = 47;

export const DEFAULT_API_BASE_URL = "/api";

function trimTrailingSlashes(value: string): string {
  let end = value.length;

  while (end > 1 && value.charCodeAt(end - 1) === SLASH_CODE) {
    end -= 1;
  }

  return end === value.length ? value : value.slice(0, end);
}

function trimLeadingSlashes(value: string): string {
  let start = 0;

  while (start < value.length && value.charCodeAt(start) === SLASH_CODE) {
    start += 1;
  }

  return start === 0 ? value : value.slice(start);
}

export function getApiBaseUrl(
  baseUrl = import.meta.env.VITE_API_BASE_URL,
): string {
  const configuredBaseUrl = baseUrl?.trim();

  return trimTrailingSlashes(
    configuredBaseUrl ? configuredBaseUrl : DEFAULT_API_BASE_URL,
  );
}

export function buildApiUrl(path: string, baseUrl?: string): string {
  const apiBaseUrl = getApiBaseUrl(baseUrl);
  const apiPath = trimLeadingSlashes(path);

  return apiPath
    ? `${apiBaseUrl === "/" ? "" : apiBaseUrl}/${apiPath}`
    : apiBaseUrl;
}

export function apiFetch(path: string, init?: RequestInit): Promise<Response> {
  return fetch(buildApiUrl(path), init);
}
