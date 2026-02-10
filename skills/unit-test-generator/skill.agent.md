---
name: unit-test-generator-skill
description: 'Genera casos de prueba unitarios automáticos para uno o varios archivos fuente. Devuelve tests, patch/diff opcional y comandos para ejecutar.'
model: "gpt-4o-or-similar"
tools:
  - codebase
  - read
  - search
  - edit/editFiles
  - execute/runInTerminal
  - execute/runTests
  - githubRepo
safeMode: "suggest-only"
---

# Unit Test Generator Skill

Propósito
- Generar pruebas unitarias reproducibles en el framework elegido (ej.: Jest, Pytest, JUnit).
- Priorizar: casos felices, validaciones, boundary cases y errores.
- Producir un patch/diff aplicable y comandos para ejecutar las pruebas.

Entrada esperada
- files: lista de rutas (ej. ["src/lib/math.js"])
- language: 'javascript' | 'typescript' | 'python' | 'java' | 'go' | ...
- testFramework: 'jest' | 'pytest' | 'junit' | ...
- coverageTarget: opcional (p. ej. 80)
- style: preferencias (mocking lib, naming)
- runTests: boolean
- safeMode: 'suggest-only' | 'apply-on-confirm' | 'auto-apply'  (por defecto 'suggest-only')

Salida
- summary: texto breve
- questions: lista de preguntas si falta contexto
- tests: mapa { testFilePath => content }
- patch: unified diff (opcional)
- runCommands: lista de comandos para ejecutar los tests
- runResult: si runTests=true { exitCode, stdout, stderr, coverageEstimate }

Reglas
1. Si falta contexto crítico, devolver preguntas (3-5) antes de generar tests.
2. Generar mocks/stubs para llamadas externas.
3. No incluir credenciales ni secrets en los tests.
4. Producir tests deterministas y minimalistas.
5. Entregar patch en formato `git apply` compatible.

Ejemplo de invocación desde un agente
{
  files: ["src/lib/math.js"],
  language: "javascript",
  testFramework: "jest",
  safeMode: "suggest-only",
  runTests: false
}