---
name: coverage-analyzer-skill
description: 'Analiza reportes de cobertura (lcov) y sugiere tests faltantes por archivo/función. Preferible: recibir lcov.info o coverage text.'
tools:
  - read
  - codebase
---
# coverage-analyzer-skill

Entrada:
- coverageReport: contenido en texto del lcov.info (o coverageText)
- sourceFiles: lista de archivos a analizar (opcional)

Salida:
- coverageSummary: [{ file, coveragePercent, linesMissed: [lineNumbers] }, ...]
- suggestions: [{ file, tests: [{ name, description, input, expected }] }]

Reglas:
- Si el coverageReport es muy grande, devolver resumen y pedir confirmación para analizar más a detalle.
- Priorizar áreas con coverage < 80%.