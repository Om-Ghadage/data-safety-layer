#!/usr/bin/env node

const { start } = require("./installer");

const command = process.argv[2];

if (command === "start") {
  start();
} else {
  console.log("Usage:");
  console.log("  npx udsl-sdk start");
}