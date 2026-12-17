<p align="center"><img src="assets/demo.gif" alt="ARA 1357 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1357 logo" width="120"></p>

# ARA 1357 — Archivo de Artesanía

**Registros de artesanía preservados cajón por cajón — metadatos auditados solo en tu máquina.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1357/actions/workflows/ci.yml/badge.svg)

## Qué hace

ARA 1357 preserva registros y metadatos de artesanía: puntúa la completitud de cada registro en ocho campos, detecta duplicados por título y técnica normalizados y ordena el riesgo de preservación según conservación, edad, copias de seguridad y falta de fotos.

- Interfaz verde paja de archivo, con cajones de piezas etiquetados
- Trilingüe EN (predeterminado) / PT / ES con preferencia guardada
- CLI + API JSON local, demostración determinista sin conexión
- Gráfico de riesgo generado por el propio código

## Interfaz

![ARA 1357](assets/print.png)

## Gráfico generado por el propio código

![chart](assets/grafico.svg)

## Cómo ejecutar

Sin dependencias externas. (TypeScript on Node 22+ type stripping, standard library only)

```bash
./bin/ara1357 demo
./bin/ara1357 audit exemplo/registros.json
./bin/ara1357 grafico assets/grafico.svg
./bin/ara1357 serve   # http://127.0.0.1:13570
make check
```

## Demostración determinista

```text
ARA 1357 — Archivo de Artesanía (demostración, 2026-12-17)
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

## Entrada de ejemplo

Datos ficticios y fijos (fecha de referencia 2026-12-17), totalmente sin conexión. Ver [`exemplo/`](exemplo/)

## API local

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1357","porta":13570}` |
| GET | `/api/demo` | auditoría de demostración determinista |
| POST | `/api/audit` | auditar `{"records":[...]}` |

## Pruebas

```bash
make test
make check   # pruebas + diff del gráfico byte a byte + demo + ejemplo
```

## Privacidad

Corre solo en `127.0.0.1`, sin conexión, sin telemetría, sin CDN y sin nube. Tus registros nunca salen de tu máquina. La interfaz es trilingüe (EN predeterminado, PT, ES) con la preferencia guardada en `localStorage`.

## Límites honestos

Completitud y riesgo son heurísticas transparentes sobre los metadatos que proporcionas. Esto no es una copia de seguridad, no guarda tus archivos y no sustituye normas archivísticas, conservadores ni política de colección.

## Licencia

MIT © 2026 allyxzs. See [LICENSE](LICENSE).
