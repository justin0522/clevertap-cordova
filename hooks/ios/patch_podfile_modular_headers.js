#!/usr/bin/env node

const fs = require("fs");
const path = require("path");

module.exports = function (context) {
  const projectRoot =
    context &&
    context.opts &&
    context.opts.projectRoot
      ? context.opts.projectRoot
      : process.cwd();

  const podfilePath = path.join(projectRoot, "platforms", "ios", "Podfile");

  if (!fs.existsSync(podfilePath)) {
    console.log("[CleverTap OutSystems patch] Podfile not found, skipping.");
    return;
  }

  let content = fs.readFileSync(podfilePath, "utf8");

  if (content.includes("use_modular_headers!")) {
    console.log("[CleverTap OutSystems patch] use_modular_headers! already exists.");
    return;
  }

  const lines = content.split(/\r?\n/);
  let insertIndex = lines.findIndex((line) => line.trim().startsWith("target "));

  if (insertIndex === -1) {
    insertIndex = lines.findIndex((line) => line.trim().startsWith("pod "));
  }

  if (insertIndex === -1) {
    lines.push("");
    lines.push("use_modular_headers!");
  } else {
    lines.splice(insertIndex, 0, "use_modular_headers!");
  }

  fs.writeFileSync(podfilePath, lines.join("\n"), "utf8");

  console.log("[CleverTap OutSystems patch] Added use_modular_headers! to Podfile.");
};