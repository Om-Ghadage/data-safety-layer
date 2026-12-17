import fs from "fs";
import path from "path";

const FILE = path.join(
  process.cwd(),
  "tenants.json"
);

export function getTenants() {
  if (!fs.existsSync(FILE)) {
    return [];
  }

  return JSON.parse(
    fs.readFileSync(FILE, "utf8")
  );
}

export function createTenant(
  tenantId: string,
  name: string
) {
  const tenants = getTenants();

  tenants.push({
    tenantId,
    name,
    createdAt: Date.now(),
  });

  fs.writeFileSync(
    FILE,
    JSON.stringify(tenants, null, 2)
  );

  return tenants;
}