// ARA 1357 — Craft Archive core: completeness, duplicates, preservation risk.

export const PORTA = 13570;
export const VERSAO = "1.0.0";
export const REFERENCE_YEAR = 2026;

export interface CraftRecord {
  id?: string;
  title: string;
  technique?: string;
  material?: string;
  region?: string;
  year?: number;
  photos?: number;
  copies?: number;
  condition?: number;
  description?: string;
}

export interface AuditedRecord {
  id: string;
  title: string;
  technique: string;
  year: number;
  completeness: number;
  missing: string[];
  risk: number;
  duplicateOf: string | null;
}

export interface Audit {
  records: AuditedRecord[];
  total: number;
  avgCompleteness: number;
  highRisk: number;
  duplicates: number;
}

export const DEMO_INPUT: { records: CraftRecord[] } = {
  "records": [
    {
      "id": "ART-001",
      "title": "Panela de Barro Preto",
      "technique": "ceramics",
      "material": "clay",
      "region": "Southeast",
      "year": 1988,
      "photos": 6,
      "copies": 3,
      "condition": 92,
      "description": "Black clay pot burnished with river stone, signed by the maker."
    },
    {
      "id": "ART-002",
      "title": "Rede de Renda de Bilro",
      "technique": "lace",
      "material": "cotton thread",
      "region": "Northeast",
      "year": 1975,
      "photos": 4,
      "copies": 2,
      "condition": 84,
      "description": "Bobbin lace hammock with geometric border pattern."
    },
    {
      "id": "ART-003",
      "title": "Viola de Cocho",
      "technique": "luthiery",
      "material": "",
      "region": "Midwest",
      "year": 1962,
      "photos": 0,
      "copies": 1,
      "condition": 58,
      "description": ""
    },
    {
      "id": "ART-004",
      "title": "Manto de Penas",
      "technique": "featherwork",
      "material": "feathers",
      "region": "North",
      "year": 1948,
      "photos": 2,
      "copies": 1,
      "condition": 42,
      "description": "Ceremonial feather mantle, fragile barbs."
    },
    {
      "id": "ART-005",
      "title": "Panela de barro preto",
      "technique": "ceramics",
      "material": "clay",
      "region": "Southeast",
      "year": 1988,
      "photos": 1,
      "copies": 1,
      "condition": 90,
      "description": "Duplicate entry from the old spreadsheet."
    },
    {
      "id": "ART-006",
      "title": "Cesto de Palha",
      "technique": "basketry",
      "material": "straw",
      "region": "North",
      "year": 2001,
      "photos": 8,
      "copies": 4,
      "condition": 96,
      "description": "Woven straw basket with dyed fibre bands."
    },
    {
      "id": "ART-007",
      "title": "Azulejo Pintado",
      "technique": "ceramics",
      "material": "glazed clay",
      "region": "",
      "year": 1995,
      "photos": 3,
      "copies": 2,
      "condition": 98,
      "description": "Hand-painted tile."
    },
    {
      "id": "ART-008",
      "title": "Escultura em Pedra-Sabao",
      "technique": "stone carving",
      "material": "soapstone",
      "region": "Southeast",
      "year": 1979,
      "photos": 5,
      "copies": 3,
      "condition": 88,
      "description": "Soapstone sculpture of a prophet figure."
    }
  ]
};

function clamp100(v: number): number {
  return Math.min(100, Math.max(0, v));
}

function round1(v: number): number {
  return Math.round(v * 10) / 10;
}

/** Eight metadata fields count toward completeness. */
export function completenessOf(r: CraftRecord): { pct: number; missing: string[] } {
  const checks: Array<[string, boolean]> = [
    ["title", Boolean(r.title && r.title.trim())],
    ["technique", Boolean(r.technique && r.technique.trim())],
    ["material", Boolean(r.material && r.material.trim())],
    ["region", Boolean(r.region && r.region.trim())],
    ["year", typeof r.year === "number" && r.year > 0],
    ["photos", typeof r.photos === "number" && r.photos > 0],
    ["description", Boolean(r.description && r.description.trim().length >= 20)],
    ["copies", typeof r.copies === "number" && r.copies > 0],
  ];
  const missing = checks.filter(([, ok]) => !ok).map(([name]) => name);
  return { pct: Math.round(((checks.length - missing.length) / checks.length) * 100), missing };
}

/** Risk: condition 45%, age 20%, few copies up to 20, no photos 10. */
export function riskOf(r: CraftRecord): number {
  const condition = clamp100(typeof r.condition === "number" ? r.condition : 50);
  const age = typeof r.year === "number" ? Math.min(100, Math.max(0, REFERENCE_YEAR - r.year)) : 50;
  const copies = typeof r.copies === "number" ? r.copies : 0;
  const copiesRisk = copies <= 1 ? 20 : copies === 2 ? 10 : 0;
  const photosRisk = typeof r.photos === "number" && r.photos > 0 ? 0 : 10;
  return round1(clamp100(0.45 * (100 - condition) + 0.2 * age + copiesRisk + photosRisk));
}

export function normalizeKey(title: string, technique: string): string {
  const norm = (s: string): string =>
    s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim().replace(/\s+/g, " ");
  return norm(title) + "|" + norm(technique);
}

export function audit(input: unknown): Audit {
  const records = (input as { records?: unknown })?.records;
  if (!Array.isArray(records) || records.length === 0) {
    throw new Error("expected {\"records\":[...]} with at least one record");
  }
  const seen = new Map<string, string>();
  const audited: AuditedRecord[] = records.map((raw, i) => {
    const r = raw as CraftRecord;
    if (!r || typeof r.title !== "string" || !r.title.trim()) {
      throw new Error("record " + (i + 1) + " needs a non-empty title");
    }
    const id = typeof r.id === "string" && r.id.trim() ? r.id : "REC-" + (i + 1);
    const key = normalizeKey(r.title, r.technique || "");
    const duplicateOf = seen.has(key) ? (seen.get(key) as string) : null;
    if (!duplicateOf) seen.set(key, id);
    const { pct, missing } = completenessOf(r);
    return {
      id,
      title: r.title,
      technique: r.technique || "",
      year: typeof r.year === "number" ? r.year : 0,
      completeness: pct,
      missing,
      risk: riskOf(r),
      duplicateOf,
    };
  });
  audited.sort((a, b) =>
    b.risk - a.risk || a.completeness - b.completeness || a.title.localeCompare(b.title));
  const avg = audited.reduce((sum, r) => sum + r.completeness, 0) / audited.length;
  return {
    records: audited,
    total: audited.length,
    avgCompleteness: Math.round(avg),
    highRisk: audited.filter((r) => r.risk >= 60).length,
    duplicates: audited.filter((r) => r.duplicateOf).length,
  };
}

export function noteKey(risk: number): string {
  return risk >= 60 ? "note_a" : risk >= 35 ? "note_b" : "note_c";
}

export function resultJson(a: Audit, input: unknown): Record<string, unknown> {
  return {
    ok: true,
    agente: "ara1357",
    metrics: [String(a.total), String(a.avgCompleteness), String(a.highRisk)],
    duplicates: a.duplicates,
    items: a.records.map((r) => ({
      title: r.title,
      meta: r.id + " · " + (r.technique || "—") + " · " + (r.year || "—") +
        " · " + r.completeness + "%" + (r.duplicateOf ? " · dup " + r.duplicateOf : ""),
      value: r.risk.toFixed(1),
      note: noteKey(r.risk),
    })),
    input,
  };
}

export function report(a: Audit, lang: string, demo: boolean): string {
  const headers: Record<string, [string, string]> = {
    en: ["ARA 1357 — Craft Archive", "ARA 1357 — Craft Archive (demo, 2026-12-17)"],
    pt: ["ARA 1357 — Arquivo de Artesanato", "ARA 1357 — Arquivo de Artesanato (demonstração, 2026-12-17)"],
    es: ["ARA 1357 — Archivo de Artesanía", "ARA 1357 — Archivo de Artesanía (demostración, 2026-12-17)"],
  };
  const h = headers[lang] || headers.en;
  const lines: string[] = [demo ? h[1] : h[0]];
  for (const r of a.records) {
    const dup = r.duplicateOf ? "  duplicate of " + r.duplicateOf : "";
    const miss = r.missing.length ? "  missing: " + r.missing.join(",") : "";
    lines.push(
      "- " + r.id.padEnd(8) + " " + r.title.padEnd(28) +
      " complete " + String(r.completeness).padStart(3) + "%  risk " + r.risk.toFixed(1) + dup + miss,
    );
  }
  lines.push(
    a.total + " records · avg completeness " + a.avgCompleteness +
    "% · " + a.highRisk + " high-risk · " + a.duplicates + " duplicates",
  );
  return lines.join("\n") + "\n";
}
