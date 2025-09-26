import { Hono } from "hono";

const app = new Hono();

app.get("/", (c) => {
	return c.text("Hello Hono!");
});

app.get("/w2", (c) => {
	return c.json({ data: "Dados do W2" });
});

export default app;
