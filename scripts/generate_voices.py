#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Genera las locuciones en español con Edge Neural TTS (es-MX-JorgeNeural y es-MX-DaliaNeural),
mide la duración exacta con ffprobe y escribe src/voiceManifest.json para sincronizar Remotion al milisegundo.
"""

import asyncio
import json
import subprocess
from pathlib import Path

import edge_tts

ROOT = Path(__file__).resolve().parent.parent
AUDIO_DIR = ROOT / "public" / "audio"
AUDIO_DIR.mkdir(parents=True, exist_ok=True)
MANIFEST_PATH = ROOT / "src" / "voiceManifest.json"
MANIFEST_PATH.parent.mkdir(parents=True, exist_ok=True)

SCENES = [
    {
        "id": "01_intro",
        "voice": "es-MX-JorgeNeural",
        "rate": "+4%",
        "pitch": "-2Hz",
        "padAfterSec": 0.7,
        "text": (
            "Bienvenido a Deadhope Deer Isle: una experiencia de supervivencia táctica donde cada bala cuenta, "
            "cada ruta tiene riesgo, y los eventos nunca descansan. Treinta y siete mods integrados, "
            "cero pago por ganar y acción constante en Latinoamérica y Estados Unidos."
        ),
    },
    {
        "id": "02_economia",
        "voice": "es-MX-DaliaNeural",
        "rate": "+6%",
        "pitch": "+0Hz",
        "padAfterSec": 0.7,
        "text": (
            "Aquí empiezas con cero HRN y no hay dinero tirado en el suelo. Saquea las islas y vende tu botín "
            "en los catorce vendedores especializados de Sunset Cross y Marina Bahía Norte. "
            "¿Buscas armas pesadas, blindados o tarjetas DNA? Atrévete a entrar a la Zona Oscura del Aeródromo Noreste "
            "con veinticinco por ciento extra en ventas, aunque el GPS dejará de funcionar dentro. "
            "Y si encuentras supervivientes civiles, recuerda que son escasos y solo intercambian algo de comida y medicamentos."
        ),
    },
    {
        "id": "03_hud",
        "voice": "es-MX-JorgeNeural",
        "rate": "+5%",
        "pitch": "-2Hz",
        "padAfterSec": 0.7,
        "text": (
            "El nuevo botín de Deer Isle ofrece más víveres, herramientas y suministros, manteniendo las armas de fuego escasas y usadas. "
            "Necesitarás un mapa físico para ubicarte y un GPS con pila de nueve voltios. "
            "Además, ya cuentas con el nuevo HUD integrado en pantalla: porcentajes exactos de vida, sangre, comida y agua, "
            "junto a tu peso real en kilos y el límite de sobrecarga en tiempo vivo, más transferencia rápida con la tecla H."
        ),
    },
    {
        "id": "04_amenazas",
        "voice": "es-MX-DaliaNeural",
        "rate": "+6%",
        "pitch": "+0Hz",
        "padAfterSec": 0.7,
        "text": (
            "Ten cuidado fuera de las zonas seguras. Escuadrones de carroñeros tienden emboscadas en campo abierto, "
            "y los infectados son mucho más letales al caer la noche. "
            "Y no confíes demasiado en quien te ayude: algunos civiles solitarios parecen aliados contra los zombis, "
            "pero son psicópatas caníbales que de la nada te traicionan, te cazan y devoran tus restos. "
            "Si matas jugadores fuera de Zona Oscura, subirás tu nivel Se Busca de una a cinco estrellas y los cazarrecompensas irán tras de ti."
        ),
    },
    {
        "id": "05_endgame",
        "voice": "es-MX-JorgeNeural",
        "rate": "+5%",
        "pitch": "-2Hz",
        "padAfterSec": 0.7,
        "text": (
            "Prepárate para el endgame: tres jefes finales en Área cuarenta y dos, Paris Island y Stonington, "
            "cuatro colinas Rey de la Colina, airdrops militares y patrullas de helicópteros Apache y Mi veinticuatro "
            "recorriendo Deer Isle con defensores y botín de alto valor. "
            "Forma tu clan con la tecla K, levanta bases con cerraduras digitales, duplica llaves de vehículos y camufla tus autos y lanchas entre los árboles."
        ),
    },
    {
        "id": "06_como_unirse",
        "voice": "es-MX-DaliaNeural",
        "rate": "+6%",
        "pitch": "+0Hz",
        "padAfterSec": 0.7,
        "text": (
            "Unirte toma menos de un minuto. Descarga el instalador oficial Deadhope Launcher, "
            "asegúrate de tener Steam abierto y ejecuta Deadhope Launcher punto exe. "
            "El lanzador detecta, descarga y actualiza automáticamente los treinta y siete mods necesarios desde Steam Workshop, "
            "limpia archivos viejos, optimiza el rendimiento y te conecta directo al servidor al pulsar Jugar Ahora."
        ),
    },
    {
        "id": "07_cierre",
        "voice": "es-MX-JorgeNeural",
        "rate": "+4%",
        "pitch": "-2Hz",
        "padAfterSec": 1.1,
        "text": (
            "Cada actualización aparece resumida en tu pantalla de carga, avisamos por chat global antes de cada reinicio, "
            "y tus personajes, bases y dinero se conservan siempre sin necesidad de wipe. "
            "Deadhope Deer Isle te espera. Nos vemos en la isla, superviviente."
        ),
    },
]


def probe_duration(path: Path) -> float:
    res = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", str(path)],
        capture_output=True, text=True, check=True
    )
    return float(res.stdout.strip())


async def gen_all():
    fps = 30
    entries = []
    cur_frame = 0
    for sc in SCENES:
        out_mp3 = AUDIO_DIR / f"{sc['id']}.mp3"
        comm = edge_tts.Communicate(sc["text"], voice=sc["voice"], rate=sc["rate"], pitch=sc["pitch"])
        await comm.save(str(out_mp3))
        dur = probe_duration(out_mp3)
        total_sec = dur + sc["padAfterSec"]
        frames = int(round(total_sec * fps))
        entries.append({
            "id": sc["id"],
            "voice": sc["voice"],
            "file": f"audio/{sc['id']}.mp3",
            "audioSec": round(dur, 3),
            "totalSec": round(total_sec, 3),
            "from": cur_frame,
            "durationInFrames": frames,
            "text": sc["text"],
        })
        cur_frame += frames
        print(f"OK {sc['id']}: {sc['voice']} -> {dur:.2f}s (+{sc['padAfterSec']}s = {frames} frames)")

    manifest = {"fps": fps, "width": 1920, "height": 1080, "totalFrames": cur_frame, "scenes": entries}
    MANIFEST_PATH.write_text(json.dumps(manifest, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"\nManifest guardado en {MANIFEST_PATH} | Duracion total: {cur_frame / fps:.2f}s ({cur_frame} frames)")


if __name__ == "__main__":
    asyncio.run(gen_all())
