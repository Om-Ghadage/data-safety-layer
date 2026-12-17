import fs from "fs";
import path from "path";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const USERS_FILE = path.join(
  process.cwd(),
  "users.json"
);

const SECRET = "SUPER_SECRET_KEY";

export function login(
  email: string,
  password: string
) {
  const users = JSON.parse(
    fs.readFileSync(USERS_FILE, "utf8")
  );

  const user = users.find(
    (u: any) => u.email === email
  );

  if (!user) {
    return null;
  }

  const valid = bcrypt.compareSync(
    password,
    user.password
  );

  if (!valid) {
    return null;
  }

  const token = jwt.sign(
    {
      id: user.id,
      tenantId: user.tenantId,
      role: user.role,
    },
    SECRET,
    {
      expiresIn: "24h",
    }
  );

  return token;
}

export function verifyToken(token: string) {
  try {
    return jwt.verify(token, SECRET);
  } catch {
    return null;
  }
}