export type LogLevel =
  | "fatal"
  | "error"
  | "warn"
  | "info"
  | "debug"
  | "trace"
  | "silent";

export interface ServerConfig {
  host: string;
  logLevel: LogLevel;
  port: number;
}

const DEFAULT_HOST = "0.0.0.0";
const DEFAULT_LOG_LEVEL: LogLevel = "info";
const DEFAULT_PORT = 3000;

export function loadConfig(env: NodeJS.ProcessEnv = process.env): ServerConfig {
  return {
    host: parseHost(env.HOST),
    logLevel: parseLogLevel(env.LOG_LEVEL),
    port: parsePort(env.PORT),
  };
}

function parseHost(value: string | undefined): string {
  const host = value ?? DEFAULT_HOST;

  if (host.length === 0) {
    throw new Error("HOST must not be empty");
  }

  return host;
}

function parseLogLevel(value: string | undefined): LogLevel {
  if (value === undefined) {
    return DEFAULT_LOG_LEVEL;
  }

  switch (value) {
    case "fatal":
    case "error":
    case "warn":
    case "info":
    case "debug":
    case "trace":
    case "silent":
      return value;
    default:
      throw new Error(
        `LOG_LEVEL must be one of fatal, error, warn, info, debug, trace, silent`,
      );
  }
}

function parsePort(value: string | undefined): number {
  if (value === undefined) {
    return DEFAULT_PORT;
  }

  const port = Number(value);

  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("PORT must be an integer from 1 through 65535");
  }

  return port;
}
