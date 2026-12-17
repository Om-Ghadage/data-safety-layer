const { execSync } = require("child_process");

function run(cmd) {
  return execSync(cmd, { stdio: "inherit" });
}

function start() {
  console.log("🚀 Starting UDSL...");

  try {
    run("docker --version");
  } catch {
    console.log("❌ Docker is not installed");
    process.exit(1);
  }

  console.log("📦 Pulling UDSL image...");
  run("docker pull omghadage/udsl-server:latest");

  try {
    run("docker rm -f udsl-server");
  } catch {}

  console.log("🔥 Starting server...");

  run(
    "docker run -d -p 3001:3001 --name udsl-server omghadage/udsl-server:latest"
  );

  console.log("✅ UDSL running at http://localhost:3001");
}

module.exports = { start };