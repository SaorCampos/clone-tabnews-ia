import { spawn } from "node:child_process";
import { createServer } from "node:net";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const NEXT_BIN = require.resolve("next/dist/bin/next");
const STARTUP_TIMEOUT_MS = 30_000;

// Pede ao sistema uma porta livre, para não colidir com um `npm run dev` aberto.
function getFreePort() {
  return new Promise((resolve, reject) => {
    const server = createServer();
    server.unref();
    server.on("error", reject);
    server.listen(0, () => {
      const { port } = server.address();
      server.close(() => resolve(port));
    });
  });
}

async function waitForServer(url, child) {
  const deadline = Date.now() + STARTUP_TIMEOUT_MS;

  while (Date.now() < deadline) {
    if (child.exitCode !== null) {
      throw new Error(`O servidor encerrou com código ${child.exitCode}.`);
    }

    try {
      await fetch(url);
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 200));
    }
  }

  throw new Error(`O servidor não respondeu em ${STARTUP_TIMEOUT_MS}ms.`);
}

function stopServer(child) {
  if (child.exitCode !== null) return Promise.resolve();

  return new Promise((resolve) => {
    child.once("exit", resolve);
    child.kill("SIGTERM");
  });
}

export default async function setup(project) {
  // O `next start` roda em modo produção e não lê o `.env.development`;
  // carregamos aqui para que o servidor (que herda o env) ache o banco local.
  process.loadEnvFile(".env.development");

  const port = await getFreePort();
  const baseUrl = `http://localhost:${port}`;

  // Roda o binário do Next direto com o Node (sem npx), para que o processo
  // que recebe o SIGTERM seja o próprio servidor.
  const child = spawn(
    process.execPath,
    [NEXT_BIN, "start", "--port", String(port)],
    { stdio: ["ignore", "ignore", "inherit"] },
  );

  try {
    await waitForServer(baseUrl, child);
  } catch (error) {
    await stopServer(child);
    throw error;
  }

  project.provide("baseUrl", baseUrl);

  return () => stopServer(child);
}
