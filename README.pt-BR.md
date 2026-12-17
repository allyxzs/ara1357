<p align="center"><img src="assets/demo.gif" alt="ARA 1357 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1357 logo" width="120"></p>

# ARA 1357 — Arquivo de Artesanato

**Registros de artesanato preservados gaveta por gaveta — metadados auditados só na sua máquina.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1357/actions/workflows/ci.yml/badge.svg)

## O que faz

O ARA 1357 preserva registros e metadados de artesanato: pontua a completude de cada registro em oito campos, detecta duplicatas por título e técnica normalizados e ordena o risco de preservação a partir de conservação, idade, cópias de segurança e falta de fotos.

- Interface verde-palha de arquivo, com gavetas de peças etiquetadas
- Trilíngue EN (padrão) / PT / ES com preferência salva
- CLI + API JSON local, demonstração determinística offline
- Gráfico de risco gerado pelo próprio código

## Interface

![ARA 1357](assets/print.png)

## Gráfico gerado pelo próprio código

![chart](assets/grafico.svg)

## Como rodar

Sem dependências externas. (TypeScript on Node 22+ type stripping, standard library only)

```bash
./bin/ara1357 demo
./bin/ara1357 audit exemplo/registros.json
./bin/ara1357 grafico assets/grafico.svg
./bin/ara1357 serve   # http://127.0.0.1:13570
make check
```

## Demonstração determinística

```text
ARA 1357 — Arquivo de Artesanato (demonstração, 2026-12-17)
- ART-003  Viola de Cocho               complete  63%  risk 61.7  missing: material,photos,description
- ART-004  Manto de Penas               complete 100%  risk 61.7
- ART-005  Panela de barro preto        complete 100%  risk 32.1  duplicate of ART-001
- ART-002  Rede de Renda de Bilro       complete 100%  risk 27.4
- ART-007  Azulejo Pintado              complete  75%  risk 17.1  missing: region,description
- ART-008  Escultura em Pedra-Sabao     complete 100%  risk 14.8
- ART-001  Panela de Barro Preto        complete 100%  risk 11.2
- ART-006  Cesto de Palha               complete 100%  risk 6.8
8 records · avg completeness 92% · 2 high-risk · 1 duplicates
```

## Entrada de exemplo

Dados fictícios e fixos (data de referência 2026-12-17), totalmente offline. Veja [`exemplo/`](exemplo/)

## API local

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1357","porta":13570}` |
| GET | `/api/demo` | auditoria de demonstração determinística |
| POST | `/api/audit` | auditar `{"records":[...]}` |

## Testes

```bash
make test
make check   # testes + diff do gráfico byte a byte + demo + exemplo
```

## Privacidade

Roda só em `127.0.0.1`, offline, sem telemetria, sem CDN e sem nuvem. Seus registros nunca saem da sua máquina. A interface é trilíngue (EN padrão, PT, ES) com a preferência salva em `localStorage`.

## Limites honestos

Completude e risco são heurísticas transparentes sobre os metadados que você fornece. Isto não é backup, não guarda seus arquivos e não substitui normas arquivísticas, conservadores nem política de acervo.

## Licença

MIT © 2026 allyxzs. See [LICENSE](LICENSE).
