# Informe de pruebas funcionales — Eje 4 Avifauna 360°

**Fecha:** 2026-12-05  
**Proyecto:** Guardianes de la Avifauna 360° (Eje 4)  
**Preview verificado:** https://aves-guardianes-preview-go0ewastg-estiben-capdevilla.vercel.app/  
**Repositorio (rama de trabajo):** https://github.com/ecapdevilla/avifauna-biffi-la-salle/tree/eje4-auditoria-mejora

## 1. Validación estructural (automática)

Comando: `node tests/validate.cjs`

Resultado:
- OK: `index.html` sintaxis inline
- OK: `eje4/index.html` sintaxis inline
- OK: `eje4/ra.html` sintaxis inline
- OK: controles, autores y enlace RA

## 2. Smoke funcional automatizado (Playwright, headless Chromium)

Script: `tests` smoke (Playwright 1.55.0 / Chromium).  
Evidencia: `tests/evidence/smoke-results.json` y capturas PNG.

### Escenarios ejecutados
- Escritorio (1366x900)
- Móvil (perfil iPhone 13)

### Casos verificados (52/52 PASS)
- Carga HTTP 200: home, `/eje4/`, `/eje4/ra.html`.
- Presencia de secciones: bienvenida, EAM, laboratorio, simulador, evidencias, rúbrica, equipo, fuentes.
- Estación 1 (diagnóstico): selección + preferencia + registro + feedback.
- Estación 2 (RA): registro de observación (con/sin cámara marcada).
- Estación 3 (comparación): respuesta correcta/incorrecta con retroalimentación explicativa.
- Estación 4 (simulador): predicción, ajuste de sliders, guardado escenario A/B, comparación A→B, explicación, guardado.
- Estación 5 (transferencia): respuesta + reflexión + feedback.
- Gamificación: progreso 5/5, 5 insignias otorgadas.
- Exportación JSON: descarga y contenido con datos de misiones.
- Persistencia: recarga conserva progreso (localStorage).
- Reinicio: limpia bitácora y vuelve a 0.
- RA: página carga, contiene `a-marker` Hiro, botón de apoyo 2D/fallback, título correcto.
- Consola: sin errores críticos (se filtran avisos esperables de cámara/permisos en headless).

## 3. Verificación de despliegue (preview Vercel)

Comprobado con HTTP:
- `/` → 200
- `/eje4/` → 200
- `/eje4/ra.html` → 200
- `/documentacion/Propuesta_EAM_Avifauna_360_Eje4.docx` → 200

## 4. Prueba RA (alcance)

**Validado en automatización:** carga de página, librerías AR.js/A-Frame declaradas, marcador Hiro presente, eventos de markerFound/markerLost, mensajes de estado, botón de marcador, fallback 2D etiquetado, chequeo de contexto seguro.  
**Pendiente (prueba física real):** permiso de cámara en dispositivo móvil real, detección del marcador Hiro impreso/pantalla, comportamiento de pérdida de marcador en campo, UX con cámara trasera. Esto no se marca como aprobado porque no fue ejecutado físicamente.

## 5. Capturas reales

- `tests/evidence/desktop-home.png`
- `tests/evidence/desktop-eje4-hero.png`
- `tests/evidence/desktop-eje4-sim.png`
- `tests/evidence/desktop-ra.png`
- `tests/evidence/desktop-eje4-full.png`
- `tests/evidence/mobile-home.png`
- `tests/evidence/mobile-eje4-hero.png`
- `tests/evidence/mobile-eje4-sim.png`
- `tests/evidence/mobile-ra.png`
- `tests/evidence/mobile-eje4-full.png`

## 6. Hallazgos abiertos

- La prueba RA física con cámara/marcador real queda pendiente.
- El formato oficial EAM debe cotejarse con el documento/ficha institucional final.
- La colaboración del equipo y la retroalimentación docente deben respaldarse con evidencia real (no incluida).
- El home `index.html` (guía original) conserva funcionalidad pero aún puede optimizarse más en copy/encoding de datos internos. El módulo Eje 4 quedó corregido y validado.