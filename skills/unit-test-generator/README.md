# Unit Test Generator Skill

Qué es
- Skill que genera tests unitarios y patches listos para aplicar. Diseñado para integrarse en un flujo TDD orquestado por un agent.

Dónde colocarlo
- Copia `skill.agent.md` en `skills/unit-test-generator/`.

Uso rápido
1. Invocar desde Copilot Chat o desde el agent: `@unit-test-generator Genera tests para src/lib/math.js usando Jest (suggest-only)`
2. Revisar output: tests propuestos, patch y runCommands.
3. Confirmar para aplicar (el agent puede aplicar usando `edit/editFiles`) o descargar el patch y aplicarlo localmente.

Recomendaciones
- Por defecto usar `safeMode: "suggest-only"`.
- Ajustar `model` si tu entorno no soporta el especificado.

Archivos incluidos
- skill.agent.md — especificación del skill
- run.js — script ejemplo de integración con un LLM (placeholder)