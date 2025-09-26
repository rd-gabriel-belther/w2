import { Hono } from "hono";
import { upgradeWebSocket } from "hono/cloudflare-workers";

const app = new Hono();

app.get("/", (c) => {
	return c.text("Hello Hono!");
});

app.get("/w2", (c) => {
	return c.json({ data: "Dados do W2" });
});

app.get(
	"/ws",
	upgradeWebSocket((c) => {
		return {
			onMessage: (event, ws) => {
				console.log(`Message from W2`);
				ws.send("Hello from W2!");
			},
			onClose: () => {
				console.log("WS Closed!");
			},
		};
	}),
);

export default app;
