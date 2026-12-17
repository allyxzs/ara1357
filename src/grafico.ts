import type { Audit } from "./arquivo.ts";

function esc(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

/** Deterministic SVG chart of preservation risk per record. */
export function graficoSvg(a: Audit): string {
  const height = 96 + a.records.length * 54;
  const parts: string[] = [
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 ' + height + '" font-family="sans-serif">',
    '<rect width="900" height="100%" fill="#1a1d10"/>',
    '<text x="40" y="48" font-size="26" font-weight="bold" fill="#f7f2ea">ARA 1357 — Craft Archive · preservation risk</text>',
  ];
  a.records.forEach((r, i) => {
    const y = 76 + i * 54;
    const w = Math.round((r.risk / 100) * 460);
    const color = r.risk >= 60 ? "#e2725b" : i % 2 === 0 ? "#b7c26a" : "#e6d88a";
    parts.push('<text x="40" y="' + (y + 20) + '" font-size="16" fill="#e8dccb">' + esc(r.title) + "</text>");
    parts.push('<rect x="340" y="' + y + '" width="' + w + '" height="26" rx="8" fill="' + color + '"/>');
    parts.push('<text x="' + (352 + w) + '" y="' + (y + 20) + '" font-size="16" font-weight="bold" fill="#f7f2ea">' + r.risk.toFixed(1) + "</text>");
  });
  parts.push("</svg>");
  return parts.join("\n") + "\n";
}
