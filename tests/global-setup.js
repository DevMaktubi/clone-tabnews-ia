import { spawn } from "node:child_process";
import { createServer } from "node:net";

// Sobe o build de produção (`next start`) numa porta livre antes dos testes
// e o desliga ao final. O build em si é feito pelo script `npm test`.

function buscarPortaLivre() {
  return new Promise((resolve, reject) => {
    const servidor = createServer();
    servidor.unref();
    servidor.on("error", reject);
    servidor.listen(0, () => {
      const { port } = servidor.address();
      servidor.close(() => resolve(port));
    });
  });
}

async function aguardarServidor(url, processo, limiteMs = 30_000) {
  const inicio = Date.now();
  while (Date.now() - inicio < limiteMs) {
    if (processo.exitCode !== null) {
      throw new Error(`O servidor encerrou com código ${processo.exitCode}.`);
    }
    try {
      await fetch(url);
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 250));
    }
  }
  throw new Error(`O servidor não respondeu em ${limiteMs}ms.`);
}

export default async function setup({ provide }) {
  const porta = await buscarPortaLivre();
  const urlBase = `http://localhost:${porta}`;

  const servidor = spawn("npx", ["next", "start", "-p", String(porta)], {
    // Grupo de processos próprio, para derrubar o `next` junto com o `npx`.
    detached: true,
    stdio: ["ignore", "ignore", "inherit"],
  });

  try {
    await aguardarServidor(urlBase, servidor);
  } catch (erro) {
    process.kill(-servidor.pid, "SIGTERM");
    throw erro;
  }

  provide("urlBase", urlBase);

  return async function teardown() {
    if (servidor.exitCode !== null) return;
    const encerrado = new Promise((resolve) => servidor.once("exit", resolve));
    process.kill(-servidor.pid, "SIGTERM");
    await encerrado;
  };
}
