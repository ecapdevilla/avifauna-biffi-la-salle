# Guardianes de la Avifauna 360° — Eje 4

Proyecto estático HTML/CSS/JavaScript (sin backend, sin base de datos, sin compilación).

## Ejecutar localmente

```bash
python -m http.server 8080
```

Abrir:
- Guía original: `http://localhost:8080/`
- Webfolio Eje 4: `http://localhost:8080/eje4/`
- Escena RA (marcador Hiro): `http://localhost:8080/eje4/ra.html`

La escena RA no debe abrirse como `file://`; requiere contexto seguro (localhost o HTTPS) y permiso de cámara.

## Estructura

- `index.html`: guía original de avifauna Biffi La Salle (se conserva como base).
- `eje4/index.html`: webfolio Eje 4 con diseño EAM, 5 misiones, gamificación, simulador y bitácora exportable.
- `eje4/ra.html`: escena de realidad aumentada real con AR.js + marcador Hiro (fallback 2D claramente etiquetado).
- `documentacion/`: propuesta EAM (DOCX) y prompt de auditoría.
- `tests/`: validación de estructura (`node tests/validate.cjs`).

## Despliegue (Vercel)

- Preset: **Other** (sitio estático). Sin build command. Output: raíz (`.`).
- No sobrescribir el observatorio Vercel existente (`aves-biffi-observatorio`). Trabajar en rama/preview y validar antes de promover.

## Pendientes reales (no inventar)

- Prueba física de RA con cámara y marcador Hiro en dispositivo real.
- Cotejo final con el formato oficial EAM del Eje 4.
- Registro de colaboración real del equipo (actas/evidencias verificables).
- Pilotaje real con estudiantes y retroalimentación docente.

## Nota de alcance

La escena usa AR.js con marcador Hiro (RA basada en marcador). El simulador es un modelo didáctico con reglas transparentes; no es una predicción ecológica real.