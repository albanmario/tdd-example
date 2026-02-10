---
name: test-runner-skill
description: 'Ejecuta tests en el entorno disponible y devuelve exit code, stdout, stderr y coverage si es posible.'
tools:
  - execute/runInTerminal
  - execute/runTests
  - read
  - vscode/vscodeAPI
---
# test-runner-skill

Entrada:
- runCommands: lista de comandos a ejecutar (ej. ["npm test -- --coverage --coverageReporters=text-lcov --coverageReporters=text"])

Salida:
- results: { exitCode, stdout, stderr, coverageText, coverageReportPath (si aplica) }

Reglas:
- Ejecutar en un terminal aislado (o sandbox proporcionado por el runtime) siempre que sea posible.
- No exponer secrets en la salida.
- Si no es posible ejecutar en el entorno del runtime, devolver instrucciones/commands para que el usuario ejecute localmente y pegue el coverage.