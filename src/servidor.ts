import { createServer } from "node:http";
import type { IncomingMessage, Server, ServerResponse } from "node:http";
import { audit, DEMO_INPUT, PORTA, resultJson } from "./arquivo.ts";
import { PAGINA } from "./pagina.ts";

function sendJson(res: ServerResponse, status: number, payload: unknown): void {
  const body = typeof payload === "string" ? payload : JSON.stringify(payload);
  res.writeHead(status, { "Content-Type": "application/json" });
  res.end(body);
}

export function criarServidor(): Server {
  return createServer((req: IncomingMessage, res: ServerResponse) => {
    const path = (req.url || "/").split("?")[0];
    if (req.method === "GET" && path === "/") {
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      res.end(PAGINA);
      return;
    }
    if (req.method === "GET" && path === "/api/health") {
      sendJson(res, 200, '{"ok":true,"agente":"ara1357","porta":13570}');
      return;
    }
    if (req.method === "GET" && path === "/api/demo") {
      sendJson(res, 200, resultJson(audit(DEMO_INPUT), DEMO_INPUT));
      return;
    }
    if (req.method === "POST" && path === "/api/audit") {
      const chunks: Buffer[] = [];
      let size = 0;
      req.on("data", (chunk: Buffer) => {
        size += chunk.length;
        if (size <= 1_048_576) chunks.push(chunk);
      });
      req.on("end", () => {
        try {
          const input: unknown = JSON.parse(Buffer.concat(chunks).toString("utf-8"));
          sendJson(res, 200, resultJson(audit(input), input));
        } catch (err) {
          sendJson(res, 400, { error: err instanceof Error ? err.message : String(err) });
        }
      });
      return;
    }
    sendJson(res, 404, { error: "not found" });
  });
}

export function servir(): void {
  criarServidor().listen(PORTA, "127.0.0.1", () => {
    console.log("ARA 1357 — Craft Archive at http://127.0.0.1:" + PORTA);
  });
}
