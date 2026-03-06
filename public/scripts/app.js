import { Hono } from "@hono/hono";
import { logger } from "@hono/hono/logger";
import { serveStatic } from "@hono/hono/deno";

const serveQuiz = (context) => {
  const body = context.get("quiz");
  return context.json(body);
};

const serveNext = (context) => {
  const body = context.get("quiz");
  const next = body[1];
  return context.json(next);
}

export const createApp = (quiz) => {
  const app = new Hono();

  app.use(logger());
  app.use(async (c, next) => {
    c.set('quiz', quiz);
    await next();
  })

  app.post("/question/next", serveNext);
  app.get("/question", serveQuiz);
  app.get("*", serveStatic({ root: "public" }));
  return app;
}