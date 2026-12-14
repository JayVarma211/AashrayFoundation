/**
 * Runs the client (Vite) and server (API) together.
 *   npm run dev
 */
import { spawn } from "node:child_process";

const children = [];

function run(command, args, label) {
  const child = spawn(command, args, {
    stdio: "inherit",
    shell: process.platform === "win32",
    env: process.env,
  });
  child.on("exit", (code) => {
    console.log(`[${label}] exited with ${code}`);
    shutdown(code ?? 0);
  });
  children.push(child);
  return child;
}

function shutdown(code) {
  for (const child of children) {
    if (!child.killed) child.kill();
  }
  process.exit(code);
}

process.on("SIGINT", () => shutdown(0));
process.on("SIGTERM", () => shutdown(0));

run("node", ["--env-file=.env.local", "server/dev.mjs"], "api");
run("npx", ["vite", "client"], "web");
