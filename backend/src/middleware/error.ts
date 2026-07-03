import type { Request, Response, NextFunction } from "express";
import { ApiError } from "../utils/ApiError";

export function errorHandler(err: unknown, _req: Request, res: Response, _next: NextFunction) {
  if (err instanceof ApiError) {
    return res.status(err.status).json({ error: err.message });
  }
  const code = (err as { code?: string })?.code;
  if (code === "P2002") {
    return res.status(409).json({ error: "That record already exists" });
  }
  console.error(err);
  res.status(500).json({ error: "Something went wrong" });
}
