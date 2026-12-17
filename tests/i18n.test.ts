import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PAGINA } from "../src/pagina.ts";

const KEYS = ["title", "subtitle", "demo", "run", "input", "results", "empty",
  "metric1", "metric2", "metric3", "value", "note", "footer", "loading", "error",
  "hero", "note_a", "note_b", "note_c"];

test("page dictionaries have equal keys in en/pt/es", () => {
  for (const k of KEYS) {
    const needle = '"' + k + '":';
    assert.equal(PAGINA.split(needle).length - 1, 3, "key " + k);
  }
  for (const frag of ['data-lang="en"', 'data-lang="pt"', 'data-lang="es"', "ara1357-lang"]) {
    assert.ok(PAGINA.includes(frag), frag);
  }
});

test("readmes exist and cross-link", () => {
  for (const name of ["README.md", "README.pt-BR.md", "README.es.md"]) {
    const text = readFileSync(new URL("../" + name, import.meta.url), "utf-8");
    assert.ok(text.includes("README.pt-BR.md"), name);
    assert.ok(text.includes("README.es.md"), name);
    assert.ok(text.includes("assets/demo.gif"), name);
  }
});
