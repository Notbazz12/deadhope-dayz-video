# DEADHOPE · DayZ DeerIsle Animated Showcase & Join Guide

Repositorio del tráiler animado oficial y guía para unirse al servidor **DEADHOPE / DEER ISLE / EVENTS / LATAM > EUA** (`164.152.122.87:2302`), construido con **Remotion** (`TypeScript` + `React`) + locuciones en español con **Edge Neural TTS**.

## Contenido del Video
1. **Intro Oficial:** Presentación de `DEADHOPE` en Deer Isle V5.9 (`37 mods`, sin contraseña, `0` pay-to-win).
2. **Economía de 0 HRN:** 14 vendedores especializados (`Sunset Cross` y `Marina Bahía Norte`), `Zona Oscura PvP +25%` sin GPS y **civiles escasos** que solo venden comida y medicina.
3. **Supervivencia, PercentageHUD y Peso:** Botín balanceado, `[M]` Mapa físico, GPS con pila 9V, `[H]` transferencia rápida y el nuevo HUD en vivo con porcentajes exactos (`Vida/Sangre/Comida/Agua`) y medidor de peso real en `kg`.
4. **Peligros Vivos:** Carroñeros (`~9 min`), noche letal, **IA Civil Psicópata Caníbal** (te ayuda contra zombis y de la nada te traiciona) y Sistema Se Busca (`★1–★5`).
5. **Endgame y Clanes:** 3 Jefes Finales, 4 KOTH, Airdrops, **Patrullas de Helicópteros Apache AH-64D & Mi-24** en rutas de Deer Isle, Clanes `[K]`, `RA Base Building`, llaves `MuchCarKey` y camuflaje `Vehicle Cover`.
6. **Cómo Unirse en 1 Clic:** Guía animada de `DEADHOPE_Launcher.exe` (descarga y actualización automática de los 37 mods desde Steam Workshop `3847813996`).
7. **Parches sin Wipe y Cierre:** Novedades en pantalla de carga y avisos en vivo por BattlEye RCon antes de reinicios.

## Estructura
- `GUION_Y_VOCES.md` — Guion completo por escena y locutores (`es-MX-JorgeNeural` y `es-MX-DaliaNeural`).
- `scripts/generate_voices.py` — Genera los audios `.mp3` con `edge-tts` y construye `src/voiceManifest.json` con duración exacta por cuadro (`30 fps`).
- `scripts/generate_bgm.py` — Sintetiza el colchón ambiental oscuro `public/audio/bgm.mp3`.
- `src/DeadHopeShowcase.tsx` — Escenas animadas 1080p en Remotion.

## Cómo volver a generar voces y renderizar
```bash
pip install edge-tts
npm install
python scripts/generate_voices.py
python scripts/generate_bgm.py
npm run build
```
El video final renderizado se guarda en `out/DEADHOPE_Trailer_Y_Guia_Unirse.mp4`.
