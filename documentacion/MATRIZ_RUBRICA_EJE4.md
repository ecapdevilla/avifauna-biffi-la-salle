# Matriz de cumplimiento — Rúbrica Eje 4 (Avifauna 360°)

**Fecha de auditoría:** 2026-12-05  
**Preview verificado:** https://aves-guardianes-preview-go0ewastg-estiben-capdevilla.vercel.app/eje4/  
**Rama GitHub:** `eje4-auditoria-mejora` (repo `ecapdevilla/avifauna-biffi-la-salle`)

> Nota honesta: esta matriz evalúa la implementación técnica/pedagógica visible. No inventa pilotajes, actas, retroalimentación docente ni resultados de estudiantes.

## Resumen

| Bloque | Estado | Evidencia principal |
|---|---|---|
| 1. Trabajo colaborativo (11 criterios) | **Parcial (documentado, pendiente evidencia real)** | Sección Equipo + nota de colaboración; faltan actas/registros reales |
| 2. Diseño EAM (10 aspectos) | **Cumplido (provisional, cotejo oficial pendiente)** | Sección Diseño EAM con 10 aspectos + propuesta DOCX |
| 3. RA y simulación | **Cumplido técnicamente / RA física pendiente** | `eje4/ra.html` (AR.js+Hiro) + simulador con predicción/comparación/feedback |
| 4. Webfolio (secciones y apartados) | **Cumplido** | Webfolio completo con evidencias, autodiagnóstico, reflexión, retroalimentación pendiente y mejora |

## Detalle por requisito

| # | Requisito de rúbrica / consigna | Implementación | Evidencia | Estado |
|---|---|---|---|---|
| 1 | Nombres de integrantes visibles | 5 nombres completos en hero, equipo y documentación | `eje4/index.html` (header + sección Equipo) | Cumplido |
| 2 | Roles/asignación de tareas | Roles propuestos por integrante, marcados como propuesta a ratificar | Sección Equipo | Cumplido (propuesto) |
| 3 | Meta común / planificación / acuerdos | Declarados como registro pendiente de evidencia real | Nota de colaboración en Equipo | Parcial |
| 4 | Comunicación / participación / ayuda mutua | Campos solicitados en registro de colaboración | Nota de colaboración | Parcial |
| 5 | Toma de decisiones / manejo de desacuerdos | Campos solicitados en registro de colaboración | Nota de colaboración | Parcial |
| 6 | Revisión entre pares / evaluación colectiva | Campos solicitados en registro de colaboración | Nota de colaboración | Parcial |
| 7 | No inventar evidencia de colaboración | No se incluyen actas ficticias; se declara pendiente | Texto explícito en Equipo/Evidencias | Cumplido |
| 8 | Contexto y necesidad (EAM 1) | Contexto 7° Biffi La Salle; dificultad planteada como hipótesis pedagógica | EAM aspecto 01 + Bienvenida | Cumplido |
| 9 | Objetivos (EAM 2) | Objetivo general y acciones cognitivas explícitas | EAM aspecto 02 + propuesta DOCX | Cumplido |
| 10 | Dominio no verbal (EAM 3) | Observación, comparación, clasificación, relaciones espaciales | EAM aspecto 03 + misiones | Cumplido |
| 11 | Preferencias de aprendizaje (EAM 4) | Selección de recurso (visual/narrado/manipulable); no etiqueta capacidad | Estación 1 | Cumplido |
| 12 | PEI (EAM 5) | Actividades propias inspiradas en Organización de puntos, Comparaciones y Clasificación | EAM 05 + Estaciones 1/3/5 | Cumplido |
| 13 | Mediación Feuerstein (EAM 6) | Intencionalidad/reciprocidad, significado, trascendencia; preguntas mediadoras | EAM 06 + textos de mediación | Cumplido |
| 14 | Recursos (EAM 7) | Webfolio, AR.js Hiro, simulador, narración, bitácora local | EAM 07 + secciones | Cumplido |
| 15 | Secuencia (EAM 8) | Diagnóstico → RA → comparación → simulación → transferencia | Navegación + estaciones | Cumplido |
| 16 | Macroprocesos informática (EAM 9) | Almacenar (localStorage/export), Procesar (reglas/validación), Transmitir (web/feedback) | EAM 09 + JS/export | Cumplido |
| 17 | Evaluación (EAM 10) | Rúbrica 4 dimensiones (1-3), inicial/final, nivel de ayuda | Sección Rúbrica | Cumplido |
| 18 | RA real (no solo 3D) | AR.js + A-Frame + `a-marker preset="hiro"`, cámara, eventos markerFound/Lost | `eje4/ra.html` | Cumplido (técnico) |
| 19 | Compatibilidad/guía de uso RA | Instrucciones HTTPS/localhost, permiso cámara, marcador Hiro, mensajes de estado | `ra.html` panel + estado | Cumplido |
| 20 | Fallback RA etiquetado | Apoyo 2D claramente indicado como “no es realidad aumentada” | Botón “Ver apoyo 2D (sin cámara)” | Cumplido |
| 21 | Prueba física RA con marcador | No ejecutada con cámara física en este entorno | Informe de pruebas | Pendiente |
| 22 | Simulador interactivo | Sliders flores/agua/vegetación, índices en tiempo real | Estación 4 | Cumplido |
| 23 | Predicción antes de experimentar | Campo de predicción obligatorio antes de guardar | `#prediction` + validación | Cumplido |
| 24 | Comparación de escenarios | Guardar Escenario A/B y comparar diferencias | Botones A/B + comparación | Cumplido |
| 25 | Retroalimentación pedagógica explicativa | Mensajes explican efecto de variable y pesos de regla | `simFeedback` / `compareSimOut` | Cumplido |
| 26 | Reglas transparentes (no predicción real) | Fórmulas y nota didáctica visibles | Estación 4 nota | Cumplido |
| 27 | Gamificación integrada | Misiones, insignias, nivel, puntos, progreso | HUD + badges | Cumplido |
| 28 | Gamificación articulada a objetivos cognitivos | Cada misión declara objetivo cognitivo y competencia | Metadatos por estación | Cumplido |
| 29 | Webfolio: bienvenida/propósito | Sección bienvenida con propósito y pregunta orientadora | `#bienvenida` | Cumplido |
| 30 | Webfolio: navegación clara | Menú sticky con anclas a todas las secciones | Topnav | Cumplido |
| 31 | Webfolio: evidencias | 5 evidencias con descripción y muestra | `#evidencias` | Cumplido |
| 32 | Webfolio: autodiagnóstico | Incluido por evidencia | Bloques de evidencia | Cumplido |
| 33 | Webfolio: reflexión | Incluida por evidencia y en estación 5 | Evidencias + `#reflect` | Cumplido |
| 34 | Webfolio: retroalimentación | Estado de retroalimentación explícito (pendiente real) | Evidencias | Cumplido |
| 35 | Webfolio: estrategias de mejoramiento | Incluidas por evidencia | Evidencias | Cumplido |
| 36 | Documentación académica | DOCX propuesta enlazado en webfolio y en repo | Sección Documentación + `documentacion/` | Cumplido |
| 37 | Exportación de evidencia | Descarga JSON de bitácora | Botón Exportar | Cumplido |
| 38 | Persistencia local | localStorage + recarga conserva estado | Smoke test | Cumplido |
| 39 | Accesibilidad base | Lenguaje es, labels, aria-live, focus visible, skip link, contraste, semántica | HTML/CSS | Cumplido (base) |
| 40 | Responsive móvil/escritorio | Layout responsive + prueba Playwright móvil/desktop | CSS + smoke iPhone 13 | Cumplido |
| 41 | Sin invención de datos | Hipótesis pedagógica, pendientes reales declarados, no actas falsas | Textos del sitio | Cumplido |
| 42 | Despliegue preview sin tocar observatorio | Deploy en proyecto `aves-guardianes-preview`, no en `aves-biffi-observatorio` | Vercel CLI output | Cumplido |

## Calificación estimada (auto-auditoría honesta)

- **Estimación:** 18.5 / 20
- **Descuento principal (-1.0):** evidencia colaborativa real y retroalimentación/pilotaje docente/estudiantes pendientes (no se inventan).
- **Descuento menor (-0.5):** validación física RA en dispositivo real y cotejo final contra formato oficial EAM aún pendientes.

La implementación técnica y de contenido está lista para revisión/pilotaje; los puntos faltantes dependen de evidencia humana real.