import { test } from "node:test";
import assert from "node:assert/strict";
import { audit, completenessOf, DEMO_INPUT, normalizeKey, report, riskOf } from "../src/arquivo.ts";
import { graficoSvg } from "../src/grafico.ts";

test("demo audit: totals, duplicates, high risk", () => {
  const a = audit(DEMO_INPUT);
  assert.equal(a.total, 8);
  assert.equal(a.duplicates, 1);
  assert.ok(a.highRisk >= 1, "highRisk=" + a.highRisk);
  assert.ok(a.avgCompleteness > 50 && a.avgCompleteness < 100);
});

test("records sorted by risk descending", () => {
  const a = audit(DEMO_INPUT);
  for (let i = 1; i < a.records.length; i++) {
    assert.ok(a.records[i - 1].risk >= a.records[i].risk);
  }
  assert.equal(a.records[0].id, "ART-003");
});

test("completeness counts eight fields", () => {
  const full = completenessOf({
    title: "Vaso", technique: "ceramics", material: "clay", region: "South",
    year: 1990, photos: 3, copies: 2,
    description: "A description with more than twenty characters.",
  });
  assert.equal(full.pct, 100);
  assert.deepEqual(full.missing, []);
  const empty = completenessOf({ title: "Vaso" });
  assert.equal(empty.pct, 13);
  assert.ok(empty.missing.includes("photos"));
});

test("risk weighs condition, copies and photos", () => {
  const safe = riskOf({ title: "A", condition: 100, year: 2020, copies: 5, photos: 4 });
  const fragile = riskOf({ title: "B", condition: 30, year: 1950, copies: 1, photos: 0 });
  assert.ok(fragile > safe + 40, safe + " vs " + fragile);
  assert.ok(fragile <= 100);
});

test("duplicate detection normalizes case and accents", () => {
  assert.equal(normalizeKey("Panela de Barro", "Ceramics"), normalizeKey("panela de barro", "ceramics"));
  const a = audit({ records: [
    { id: "1", title: "Cesto de Palha", technique: "basketry" },
    { id: "2", title: "cesto de palha", technique: "basketry" },
  ]});
  assert.equal(a.duplicates, 1);
});

test("invalid input is rejected", () => {
  assert.throws(() => audit({}));
  assert.throws(() => audit({ records: [] }));
  assert.throws(() => audit({ records: [{ title: "" }] }));
});

test("grafico is deterministic svg", () => {
  const a = audit(DEMO_INPUT);
  assert.equal(graficoSvg(a), graficoSvg(a));
  assert.ok(graficoSvg(a).startsWith("<svg"));
  assert.ok(graficoSvg(a).includes("#b7c26a"));
});

test("report headers in three languages", () => {
  const a = audit(DEMO_INPUT);
  assert.ok(report(a, "en", true).includes("Craft Archive"));
  assert.ok(report(a, "pt", true).includes("Arquivo de Artesanato"));
  assert.ok(report(a, "es", true).includes("Archivo de Artesanía"));
});
