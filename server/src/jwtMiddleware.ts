import { Request, Response, NextFunction } from "express";
import { verifyToken } from "./authService";

export function requireJwt(
  req: Request,
  res: Response,
  next: NextFunction
) {
  const auth = req.headers.authorization;

  if (!auth) {
    return res.status(401).json({
      success: false,
      message: "Missing token",
    });
  }

  const token = auth.replace("Bearer ", "");

  const payload = verifyToken(token);

  if (!payload) {
    return res.status(401).json({
      success: false,
      message: "Invalid token",
    });
  }

  (req as any).user = payload;

  next();
}