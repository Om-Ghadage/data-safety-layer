import { Request, Response, NextFunction } from "express";
import { validateApiKey } from "./auth";

export function requireApiKey(
  req: Request,
  res: Response,
  next: NextFunction
) {
  const apiKey = req.header("x-api-key");

  if (!apiKey) {
    return res.status(401).json({
      success: false,
      message: "Missing API key",
    });
  }

  const tenant = validateApiKey(apiKey);

  if (!tenant) {
    return res.status(403).json({
      success: false,
      message: "Invalid API key",
    });
  }

  (req as any).tenant = tenant;

  next();
}