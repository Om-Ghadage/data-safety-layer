import express from "express";
import cors from "cors";

import { router } from "./routes";

import { requireApiKey } from "./authMiddleware";
import { rateLimitMiddleware } from "./rateLimitMiddleware";

import { login } from "./authService";

const app = express();

app.use(cors());
app.use(express.json());

console.log("BOOTING SERVER");

/**
 * HEALTH CHECK
 */
app.get("/", (_req, res) => {
  res.send("OK");
});

/**
 * PUBLIC LOGIN ROUTE
 * NO API KEY REQUIRED
 */
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  const token = login(email, password);

  if (!token) {
    return res.status(401).json({
      success: false,
      message: "Invalid credentials",
    });
  }

  return res.json({
    success: true,
    token,
  });
});

/**
 * PROTECTED ROUTES
 */
app.use(
  "/data",
  requireApiKey,
  rateLimitMiddleware,
  router
);

const PORT = 3001;

app.listen(PORT, () => {
  console.log(`SERVER RUNNING ON ${PORT}`);
});