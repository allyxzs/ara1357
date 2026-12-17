import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import type { Server } from "node:http";
import { criarServidor } from "../src/servidor.ts";

let server: Server;
let base = "";

before(async () => {
  server = criarServidor();
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const addr = server.address();
  base = "http://127.0.0.1:" + (typeof addr === "object" && addr ? addr.port : 0);
});
after(() => server.close());

test("GET /api/health exact contract", async () => {
  const r = await fetch(base + "/api/health");
  assert.equal(r.status, 200);
  assert.deepEqual(await r.json(), { ok: true, agente: "ara1357", porta: 13570 });
});

test("GET /api/demo returns audited records", async () => {
  const r = await fetch(base + "/api/demo");
  const d = await r.json();
  assert.equal(d.items.length, 8);
  assert.equal(d.duplicates, 1);
  assert.ok(d.input.records.length === 8);
});

test("POST /api/audit and error handling", async () => {
  const ok = await fetch(base + "/api/audit", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ records: [{ title: "Vaso", technique: "ceramics", condition: 90 }] }),
  });
  assert.equal(ok.status, 200);
  const bad = await fetch(base + "/api/audit", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: "{}",
  });
  assert.equal(bad.status, 400);
});

test("GET / serves the trilingual page", async () => {
  const r = await fetch(base + "/");
  const html = await r.text();
  assert.ok(html.includes('data-lang="pt"'));
  assert.ok(html.includes("localStorage"));
});
