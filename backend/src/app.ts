import express from "express";
import cors from "cors";
import routes from "./routes";
import { errorHandler } from "./middleware/error";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/health", (_req, res) => res.json({ ok: true }));
app.use("/api", routes);

app.use((_req, res) => res.status(404).json({ error: "Route not found" }));
app.use(errorHandler);

export default app;
