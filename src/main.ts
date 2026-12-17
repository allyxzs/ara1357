import { readFileSync, writeFileSync } from "node:fs";
import { audit, DEMO_INPUT, report, VERSAO } from "./arquivo.ts";
import { graficoSvg } from "./grafico.ts";
import { servir } from "./servidor.ts";

const raw = process.argv.slice(2);
let lang = "en";
const args: string[] = [];
for (let i = 0; i < raw.length; i++) {
  if (raw[i] === "--lang" && i + 1 < raw.length) {
    lang = raw[i + 1];
    i++;
  } else {
    args.push(raw[i]);
  }
}
if (!["en", "pt", "es"].includes(lang)) {
  console.error("--lang must be en, pt or es");
  process.exit(1);
}
const cmd = args[0] || "help";
try {
  if (cmd === "--version" || cmd === "-V" || cmd === "version") {
    console.log("ara1357 " + VERSAO);
  } else if (cmd === "demo") {
    process.stdout.write(report(audit(DEMO_INPUT), lang, true));
  } else if (cmd === "audit") {
    if (!args[1]) {
      console.error("usage: ara1357 audit <file.json>");
      process.exit(1);
    }
    const input: unknown = JSON.parse(readFileSync(args[1], "utf-8"));
    process.stdout.write(report(audit(input), lang, false));
  } else if (cmd === "grafico") {
    const svg = graficoSvg(audit(DEMO_INPUT));
    if (args[1]) {
      writeFileSync(args[1], svg);
      console.log("wrote " + args[1]);
    } else {
      process.stdout.write(svg);
    }
  } else if (cmd === "serve") {
    servir();
  } else {
    console.log(
      "ARA 1357 — Craft Archive\n\nUsage:\n  ara1357 demo [--lang en|pt|es]\n" +
      "  ara1357 audit <file.json>\n  ara1357 grafico [output.svg]\n" +
      "  ara1357 serve        # http://127.0.0.1:13570\n  ara1357 --version",
    );
  }
} catch (err) {
  console.error("error: " + (err instanceof Error ? err.message : String(err)));
  process.exit(1);
}
