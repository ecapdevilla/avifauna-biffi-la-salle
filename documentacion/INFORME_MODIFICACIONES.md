# Informe de modificaciones y pendientes — Eje 4

**Fecha:** 2026-12-05  
**Rama:** `eje4-auditoria-mejora`  
**Preview verificado:** https://aves-guardianes-preview-go0ewastg-estiben-capdevilla.vercel.app/

## Modificaciones realizadas

1. **Eje 4 / Webfolio (`eje4/index.html`) reconstruido completo**
   - Corrección de codificación/encoding roto (mojibake) y contenido truncado.
   - Diseño UX/UI premium educativo: hero visual, navegación sticky, tarjetas, paleta ecológica, tipografía, responsive.
   - Estructura académica completa: bienvenida, 10 aspectos EAM, misiones, simulador, evidencias, rúbrica, equipo, fuentes.
   - Gamificación integrada: 5 misiones, insignias, nivel, puntos, barra de progreso, mensajes por misión.
   - Simulador mejorado: predicción obligatoria, reglas transparentes, comparación de escenarios A/B, retroalimentación explicativa, reinicio.
   - Evidencias por estación: descripción, referencia, autodiagnóstico, retroalimentación pendiente, mejora y reflexión.
   - Accesibilidad base: skip link, labels, aria-live, focus visible, semántica, contraste.
   - Exportación JSON y persistencia localStorage.

2. **RA (`eje4/ra.html`) reforzada**
   - Mantiene AR.js + A-Frame + marcador Hiro (RA real por marcador).
   - Mensajes de estado para carga/detección/pérdida de marcador.
   - Aviso de contexto seguro (HTTPS/localhost).
   - Instrucciones claras y enlace al marcador Hiro.
   - Fallback 2D claramente etiquetado como “no es realidad aumentada”.

3. **Guía original (`index.html`)**
   - Corrección de textos visibles con encoding dañado y banner de acceso al Eje 4.
   - Se preservó la funcionalidad de guía de avifauna.

4. **Documentación/QA**
   - README actualizado.
   - Informe de pruebas, matriz de rúbrica y este informe de modificaciones.
   - Evidencia de smoke test Playwright (desktop/móvil) con capturas.

5. **Control de cambios / despliegue**
   - Rama de trabajo creada y publicada: `eje4-auditoria-mejora`.
   - Preview desplegado en Vercel (proyecto `aves-guardianes-preview`), sin tocar `aves-biffi-observatorio`.

## Pendientes reales

- **Prueba física RA:** validar cámara, permisos y detección de marcador Hiro en celular real (Android/iOS) sobre la URL HTTPS.
- **Cotejo formato oficial EAM:** confirmar con la docente que los 10 aspectos coinciden exactamente con la ficha/formato oficial.
- **Evidencia colaborativa real:** actas/capturas de reuniones, acuerdos y revisiones entre pares.
- **Pilotaje:** aplicación real con estudiantes y retroalimentación docente (no inventada).
- **Doc Word final:** añadir la URL preview/producción final validada cuando el equipo defina la promoción.

## Riesgos / notas

- No se promovió a producción para evitar afectar versiones previas/observatorio.
- La detección AR depende de cámara, luz, navegador y permisos del dispositivo.
- El simulador es didáctico (no predictivo ecológico).