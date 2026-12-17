import { Request, Response, NextFunction } from "express";
import { checkRateLimit } from "./rateLimiter";

export function rateLimitMiddleware(
  req: Request,
  res: Response,
  next: NextFunction
) {
  const tenantId = (req as any).tenant?.tenantId;

  if (!tenantId) {
    return res.status(401).json({
      success: false,
      message: "Tenant not found",
    });
  }

  const result = checkRateLimit(tenantId);

  if (!result.allowed) {
    return res.status(429).json({
      success: false,
      message: "Rate limit exceeded",
      resetAt: new Date(result.resetTime),
    });
  }

  next();
}