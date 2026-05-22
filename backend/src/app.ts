import fastify, {
  type FastifyInstance,
  type FastifyServerOptions,
} from "fastify";

const HEALTH_RESPONSE = { status: "ok" as const };

export function buildApp(options: FastifyServerOptions = {}): FastifyInstance {
  const app = fastify(options);

  app.get("/health", () => HEALTH_RESPONSE);
  app.get("/api/health", () => HEALTH_RESPONSE);

  return app;
}
