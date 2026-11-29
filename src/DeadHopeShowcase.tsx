import React from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import manifest from "./voiceManifest.json";

type SceneMeta = (typeof manifest.scenes)[number];

const FONT_HEAD = '"Bahnschrift", "Segoe UI Black", "Arial Black", sans-serif';
const FONT_UI = '"Segoe UI", "Roboto", "Arial", sans-serif';
const FONT_MONO = '"Consolas", "Courier New", monospace';

const KenBurnsBg: React.FC<{
  src: string;
  durationInFrames: number;
  overlayOpacity?: number;
  zoomFrom?: number;
  zoomTo?: number;
}> = ({ src, durationInFrames, overlayOpacity = 0.72, zoomFrom = 1.04, zoomTo = 1.15 }) => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, durationInFrames], [zoomFrom, zoomTo], {
    extrapolateRight: "clamp",
  });
  const panX = interpolate(frame, [0, durationInFrames], [-16, 16], {
    extrapolateRight: "clamp",
  });
  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#080A0E" }}>
      <Img
        src={staticFile(src)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: `scale(${scale}) translateX(${panX}px)`,
          filter: "contrast(1.06) saturate(1.08)",
        }}
      />
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 68% 42%, rgba(8,10,14,${
            overlayOpacity * 0.52
          }) 0%, rgba(8,10,14,${overlayOpacity}) 56%, rgba(6,8,11,0.95) 100%)`,
        }}
      />
      <AbsoluteFill
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, rgba(255,255,255,0.018) 0px, rgba(255,255,255,0.018) 1px, transparent 1px, transparent 4px)",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};

const Card: React.FC<{
  children: React.ReactNode;
  accent?: string;
  delay?: number;
  style?: React.CSSProperties;
}> = ({ children, accent = "#D4202B", delay = 0, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const spr = spring({ frame: Math.max(0, frame - delay), fps, config: { damping: 16, stiffness: 120 } });
  return (
    <div
      style={{
        background: "rgba(13, 17, 24, 0.88)",
        border: "1px solid rgba(255,255,255,0.11)",
        borderLeft: `5px solid ${accent}`,
        borderRadius: 6,
        padding: "20px 24px",
        boxShadow: "0 14px 36px rgba(0,0,0,0.48)",
        opacity: spr,
        transform: `translateY(${interpolate(spr, [0, 1], [24, 0])}px)`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

const SectionTitle: React.FC<{
  eyebrow: string;
  title: string;
  accent?: string;
}> = ({ eyebrow, title, accent = "#D4202B" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const spr = spring({ frame, fps, config: { damping: 18, stiffness: 130 } });
  return (
    <div
      style={{
        opacity: spr,
        transform: `translateY(${interpolate(spr, [0, 1], [-18, 0])}px)`,
        marginBottom: 26,
      }}
    >
      <div
        style={{
          fontFamily: FONT_MONO,
          fontSize: 18,
          fontWeight: 700,
          letterSpacing: 3,
          color: accent,
          textTransform: "uppercase",
          marginBottom: 8,
        }}
      >
        {eyebrow}
      </div>
      <div
        style={{
          fontFamily: FONT_HEAD,
          fontSize: 56,
          lineHeight: 1.06,
          fontWeight: 900,
          color: "#F6F8FB",
          textShadow: "0 4px 20px rgba(0,0,0,0.75)",
        }}
      >
        {title}
      </div>
    </div>
  );
};

// ============================================================================
// ESCENA 1: INTRO OFICIAL
// ============================================================================
const SceneIntro: React.FC<{ scene: SceneMeta }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const logoSpr = spring({ frame: Math.max(0, frame - 6), fps, config: { damping: 14, stiffness: 100 } });
  const stats = [
    { k: "37 MODS", v: "Instalación automática" },
    { k: "0 HRN", v: "Sin Pay-to-Win" },
    { k: "14 TRADER", v: "3 Zonas Especializadas" },
    { k: "SIN WIPE", v: "Parches continuos" },
  ];

  return (
    <AbsoluteFill>
      <KenBurnsBg src="assets/deadhope_1.jpg" durationInFrames={scene.durationInFrames} overlayOpacity={0.68} />
      <AbsoluteFill style={{ padding: "88px 96px 120px", justifyContent: "space-between" }}>
        <div>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 14,
              background: "rgba(212, 32, 43, 0.92)",
              padding: "8px 18px",
              borderRadius: 4,
              fontFamily: FONT_MONO,
              fontSize: 20,
              fontWeight: 700,
              color: "#FFF",
              letterSpacing: 2,
              opacity: logoSpr,
            }}
          >
            <span>SERVIDOR OFICIAL DAYZ 1.30</span>
            <span>·</span>
            <span>DEER ISLE V5.9</span>
          </div>

          <div
            style={{
              marginTop: 22,
              fontFamily: FONT_HEAD,
              fontSize: 134,
              fontWeight: 900,
              letterSpacing: 5,
              lineHeight: 0.95,
              color: "#FFFFFF",
              textShadow: "0 10px 45px rgba(0,0,0,0.9)",
              opacity: logoSpr,
              transform: `scale(${interpolate(logoSpr, [0, 1], [0.94, 1])})`,
              transformOrigin: "left center",
            }}
          >
            DEADHOPE
          </div>

          <div
            style={{
              marginTop: 14,
              fontFamily: FONT_UI,
              fontSize: 34,
              fontWeight: 700,
              color: "#DCE3EE",
              opacity: logoSpr,
            }}
          >
            DEADHOPE / DEER ISLE / EVENTS / LATAM &gt; EUA
          </div>

          <div
            style={{
              marginTop: 26,
              display: "inline-flex",
              alignItems: "center",
              gap: 20,
              background: "rgba(12, 16, 23, 0.9)",
              border: "1px solid rgba(46, 204, 113, 0.55)",
              borderRadius: 6,
              padding: "14px 24px",
              fontFamily: FONT_MONO,
              fontSize: 24,
              color: "#4CE08A",
              opacity: spring({ frame: Math.max(0, frame - 24), fps }),
            }}
          >
            <span>● ONLINE</span>
            <span style={{ color: "#E8EEF7" }}>164.152.122.87:2302</span>
            <span style={{ color: "#9AA5B8" }}>· SIN CONTRASEÑA · 20 SLOTS</span>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 22 }}>
          {stats.map((st, idx) => (
            <Card key={st.k} accent={idx % 2 === 0 ? "#D4202B" : "#F5B942"} delay={36 + idx * 10}>
              <div style={{ fontFamily: FONT_HEAD, fontSize: 40, color: "#FFFFFF", fontWeight: 900 }}>{st.k}</div>
              <div style={{ fontFamily: FONT_UI, fontSize: 20, color: "#B8C4D4", marginTop: 4 }}>{st.v}</div>
            </Card>
          ))}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ============================================================================
// ESCENA 2: ECONOMÍA 0 HRN, MERCADOS Y CIVILES ESCASOS
// ============================================================================
const SceneEconomia: React.FC<{ scene: SceneMeta }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const counterHrn = Math.round(
    interpolate(frame, [60, 260], [0, 12500], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
  );

  return (
    <AbsoluteFill>
      <KenBurnsBg src="assets/deadhope_2.jpg" durationInFrames={scene.durationInFrames} overlayOpacity={0.78} />
      <AbsoluteFill style={{ padding: "76px 86px 120px" }}>
        <SectionTitle
          eyebrow="CAPÍTULO 01 // ECONOMÍA DE SUPERVIVENCIA"
          title="EMPIEZAS CON 0 HRN · BOTÍN REAL Y MERCADOS"
          accent="#F5B942"
        />

        <div style={{ display: "grid", gridTemplateColumns: "1.15fr 0.85fr", gap: 30, flex: 1 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <Card accent="#2ECC71" delay={18}>
              <div style={{ fontFamily: FONT_HEAD, fontSize: 28, color: "#4CE08A" }}>
                ZONA SEGURA · SUNSET CROSS &amp; MARINA BAHÍA NORTE
              </div>
              <div style={{ fontFamily: FONT_UI, fontSize: 22, color: "#D6DFEB", marginTop: 8, lineHeight: 1.4 }}>
                10 vendedores especializados (Armas SNAFU, Ropa, Medicina, Vehículos/Barcos y Herramientas). Solo compran
                y venden artículos de su propio ramo.
              </div>
            </Card>

            <Card accent="#D4202B" delay={180}>
              <div style={{ fontFamily: FONT_HEAD, fontSize: 28, color: "#FF5E66" }}>
                ZONA OSCURA PVP · AERÓDROMO NORESTE (+25% EN VENTAS)
              </div>
              <div style={{ fontFamily: FONT_UI, fontSize: 22, color: "#D6DFEB", marginTop: 8, lineHeight: 1.4 }}>
                4 vendedores Black Market con rifles pesados, blindados, botas tácticas, C4 y tarjetas DNA. PvP libre y
                bloqueo total de señal GPS dentro del perímetro.
              </div>
            </Card>

            <Card accent="#38BDF8" delay={430}>
              <div style={{ fontFamily: FONT_HEAD, fontSize: 28, color: "#67D2FF" }}>
                SUPERVIVIENTES CIVILES ESCASOS (SOLO COMIDA Y MEDICINA)
              </div>
              <div style={{ fontFamily: FONT_UI, fontSize: 22, color: "#D6DFEB", marginTop: 8, lineHeight: 1.4 }}>
                Encuentros escasos en islas y rutas. Cada civil carga únicamente 1 a 3 víveres o medicamentos de
                supervivencia para intercambiar con [ F ].
              </div>
            </Card>
          </div>

          <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 20 }}>
            <Card accent="#F5B942" delay={40} style={{ textAlign: "center", padding: "34px 26px" }}>
              <div style={{ fontFamily: FONT_MONO, fontSize: 18, color: "#A2B0C4", letterSpacing: 2 }}>
                DINERO EN EL SUELO: 0 · GANA SAQUEANDO
              </div>
              <div style={{ fontFamily: FONT_HEAD, fontSize: 78, color: "#F5B942", marginTop: 10 }}>
                {counterHrn.toLocaleString("en-US")} HRN
              </div>
              <div style={{ fontFamily: FONT_UI, fontSize: 21, color: "#CED8E6", marginTop: 6 }}>
                Pulsa [ O ] o [ F ] en cualquier terminal o vendedor
              </div>
            </Card>

            <Card accent="#A855F7" delay={260}>
              <div style={{ fontFamily: FONT_HEAD, fontSize: 25, color: "#D8B4FE", marginBottom: 8 }}>
                REGLAS CLARAS DE COMERCIO
              </div>
              <div style={{ fontFamily: FONT_UI, fontSize: 20, color: "#D0D9E8", lineHeight: 1.5 }}>
                • Munición suelta y cargadores tasados bala por bala{"\n"}
                • 0 armas de fuego Black Market tiradas en el mapa{"\n"}
                • Defiende civiles para subir Confianza y descuentos
              </div>
            </Card>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ============================================================================
// ESCENA 3: SUPERVIVENCIA, PERCENTAGEHUD + PESO Y NAVEGACIÓN
// ============================================================================
const SceneHud: React.FC<{ scene: SceneMeta }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const zoomSpr = spring({ frame: Math.max(0, frame - 200), fps, config: { damping: 18, stiffness: 80 } });

  return (
    <AbsoluteFill>
      <KenBurnsBg src="assets/deadhope_3.jpg" durationInFrames={scene.durationInFrames} overlayOpacity={0.82} />
      <AbsoluteFill style={{ padding: "74px 86px 120px" }}>
        <SectionTitle
          eyebrow="CAPÍTULO 02 // NUEVO HUD EN TIEMPO VIVO"
          title="PERCENTAGEHUD + PESO REAL EN KG Y NAVEGACIÓN"
          accent="#2ECC71"
        />

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.05fr", gap: 34, alignItems: "center", flex: 1 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <Card accent="#2ECC71" delay={20}>
              <div style={{ fontFamily: FONT_HEAD, fontSize: 26, color: "#4CE08A" }}>
                PERCENTAGEHUD INTEGRADO (VIDA · SANGRE · COMIDA · AGUA)
              </div>
              <div style={{ fontFamily: FONT_UI, fontSize: 21, color: "#D7E0EC", marginTop: 6, lineHeight: 1.4 }}>
                Porcentajes exactos en vivo sobre tus íconos de estado con alertas por color (verde, ámbar y rojo) para
                anticipar cada emergencia.
              </div>
            </Card>

            <Card accent="#38BDF8" delay={220}>
              <div style={{ fontFamily: FONT_HEAD, fontSize: 26, color: "#67D2FF" }}>
                MEDIDOR DE PESO ENCIMA Y LÍMITE (30.0 KG)
              </div>
              <div style={{ fontFamily: FONT_UI, fontSize: 21, color: "#D7E0EC", marginTop: 6, lineHeight: 1.4 }}>
                Ve al instante cuántos kilos cargas (`3.2 / 30.0 kg`), barra progresiva y aviso de SOBRECARGA dentro y
                fuera del inventario `[TAB]`.
              </div>
            </Card>

            <Card accent="#F5B942" delay={420}>
              <div style={{ fontFamily: FONT_HEAD, fontSize: 26, color: "#F5B942" }}>
                MAPA [ M ] · GPS CON PILA 9V · TRANSFERENCIA [ H ]
              </div>
              <div style={{ fontFamily: FONT_UI, fontSize: 21, color: "#D7E0EC", marginTop: 6, lineHeight: 1.4 }}>
                Necesitas Mapa físico para abrir `[M]`, GPS con pila para tu posición y pulsa `[H]` sobre cualquier objeto
                para pasarlo al instante.
              </div>
            </Card>
          </div>

          <div
            style={{
              position: "relative",
              borderRadius: 10,
              overflow: "hidden",
              border: "2px solid rgba(56,189,248,0.55)",
              boxShadow: "0 20px 60px rgba(0,0,0,0.75)",
              transform: `scale(${interpolate(zoomSpr, [0, 1], [0.96, 1.02])})`,
            }}
          >
            <Img src={staticFile("assets/hud_ingame.jpg")} style={{ width: "100%", display: "block" }} />
            <div
              style={{
                position: "absolute",
                right: 16,
                bottom: 58,
                width: 245,
                height: 120,
                border: "3px solid #F5B942",
                borderRadius: 8,
                boxShadow: "0 0 28px rgba(245,185,66,0.7)",
                opacity: zoomSpr,
              }}
            />
            <div
              style={{
                position: "absolute",
                left: 18,
                bottom: 18,
                background: "rgba(9,12,17,0.9)",
                borderLeft: "4px solid #2ECC71",
                padding: "10px 16px",
                borderRadius: 4,
                fontFamily: FONT_MONO,
                fontSize: 18,
                color: "#E8F0FA",
              }}
            >
              CAPTURA REAL EN VIVO · PESO + SALDO + PERCENTAGEHUD
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ============================================================================
// ESCENA 4: AMENAZAS VIVAS (CARROÑEROS, CANÍBALES, SE BUSCA)
// ============================================================================
const SceneAmenazas: React.FC<{ scene: SceneMeta }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const betrayalPhase = frame > 350;

  return (
    <AbsoluteFill>
      <KenBurnsBg src="assets/deadhope_4.jpg" durationInFrames={scene.durationInFrames} overlayOpacity={0.78} />
      <AbsoluteFill style={{ padding: "74px 86px 120px" }}>
        <SectionTitle
          eyebrow="CAPÍTULO 03 // IA DINÁMICA Y PELIGROS EN DEER ISLE"
          title="CARROÑEROS, PSICÓPATAS CANÍBALES Y SE BUSCA ★1–★5"
          accent="#D4202B"
        />

        <div style={{ display: "grid", gridTemplateColumns: "1.15fr 0.85fr", gap: 30, flex: 1, alignItems: "center" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <Card accent="#F5B942" delay={20}>
              <div style={{ fontFamily: FONT_HEAD, fontSize: 27, color: "#F5B942" }}>
                EMBOSCADAS DE CARROÑEROS (~9 MIN) Y NOCHE LETAL
              </div>
              <div style={{ fontFamily: FONT_UI, fontSize: 21, color: "#D6DFEB", marginTop: 6, lineHeight: 1.4 }}>
                Escuadrones de carroñeros rodean jugadores en terreno abierto con bengalas y alijo del líder (+8,000 HRN).
                Al caer la noche los zombis pegan más fuerte y sueltan botín especial.
              </div>
            </Card>

            <Card accent={betrayalPhase ? "#FF2E3B" : "#2ECC71"} delay={240}>
              <div style={{ fontFamily: FONT_HEAD, fontSize: 27, color: betrayalPhase ? "#FF4B55" : "#4CE08A" }}>
                {betrayalPhase
                  ? "¡TRAICIÓN CANÍBAL! EL CIVIL TE ATACA Y DEVORA TUS RESTOS"
                  : "IA CIVIL PSICÓPATA · PRIMERO TE AYUDA CONTRA ZOMBIS..."}
              </div>
              <div style={{ fontFamily: FONT_UI, fontSize: 21, color: "#D6DFEB", marginTop: 6, lineHeight: 1.4 }}>
                Algunos civiles solitarios limpian zombis contigo al principio, pero tras unos momentos pierden la razón,
                cambian a hostiles y devoran a su víctima.
              </div>
            </Card>

            <Card accent="#D4202B" delay={520}>
              <div style={{ fontFamily: FONT_HEAD, fontSize: 27, color: "#FF6B73" }}>
                SISTEMA SE BUSCA (★1 A ★5) + CAZARRECOMPENSAS
              </div>
              <div style={{ fontFamily: FONT_UI, fontSize: 21, color: "#D6DFEB", marginTop: 6, lineHeight: 1.4 }}>
                Matar fuera de Zona Oscura envía escuadrones cazarrecompensas tras tu rastro. Sobrevivir estrellas
                otorga pagos progresivos (+1,800 hasta +22,000 HRN).
              </div>
            </Card>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 16,
            }}
          >
            <Img
              src={staticFile("assets/cartel_se_busca.png")}
              style={{
                width: "84%",
                borderRadius: 10,
                border: "2px solid rgba(212,32,43,0.7)",
                boxShadow: "0 20px 50px rgba(0,0,0,0.8)",
              }}
            />
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ============================================================================
// ESCENA 5: ENDGAME, HELICÓPTEROS APACHE, CLANES Y VEHÍCULOS
// ============================================================================
const SceneEndgame: React.FC<{ scene: SceneMeta }> = ({ scene }) => {
  const cards = [
    {
      accent: "#D4202B",
      title: "3 JEFES FINALES + KOTH + AIRDROPS",
      body: "Titán (Área 42), Zryachiy (Paris Island) y Carnicero (Stonington), además de 4 colinas KOTH y Airdrops con tarjetas DNA.",
      delay: 15,
    },
    {
      accent: "#38BDF8",
      title: "HELICÓPTEROS APACHE & MI-24 EN DEER ISLE",
      body: "4 rutas aéreas reales sobre la isla, variantes de camuflaje, combate aire-tierra, defensores IA y botín SNAFU + DNA en el derribo.",
      delay: 190,
    },
    {
      accent: "#F5B942",
      title: "CLANES [ K ] · TERRITORIO Y ASALTOS",
      body: "Crea tu clan, reclama territorio HQ, activa vendedor propio para miembros y defiende tu bóveda contra raids enemigos.",
      delay: 380,
    },
    {
      accent: "#2ECC71",
      title: "BASES RA + LLAVES Y CAMUFLAJE VEHICULAR",
      body: "Construcción con RA CodeLock, duplicadora de llaves MuchCarKey, inventario dentro de vehículos y redes CamoNet.",
      delay: 500,
    },
  ];

  return (
    <AbsoluteFill>
      <KenBurnsBg src="assets/deadhope_5.jpg" durationInFrames={scene.durationInFrames} overlayOpacity={0.76} />
      <AbsoluteFill style={{ padding: "76px 86px 120px" }}>
        <SectionTitle
          eyebrow="CAPÍTULO 04 // ENDGAME, EVENTOS AÉREOS Y CLANES"
          title="CONQUISTA DEER ISLE CON TU ESCUADRÓN"
          accent="#38BDF8"
        />

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 26, flex: 1, alignContent: "center" }}>
          {cards.map((c) => (
            <Card key={c.title} accent={c.accent} delay={c.delay} style={{ padding: "28px 30px" }}>
              <div style={{ fontFamily: FONT_HEAD, fontSize: 30, color: "#FFFFFF", marginBottom: 10 }}>{c.title}</div>
              <div style={{ fontFamily: FONT_UI, fontSize: 22, color: "#D2DCEB", lineHeight: 1.45 }}>{c.body}</div>
            </Card>
          ))}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ============================================================================
// ESCENA 6: CÓMO UNIRSE EN 1 CLIC (MOCKUP DEADHOPE_LAUNCHER.EXE)
// ============================================================================
const SceneComoUnirse: React.FC<{ scene: SceneMeta }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const dlPct = interpolate(frame, [90, 440], [12, 100], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const isReady = dlPct >= 99.5;

  const steps = [
    { n: "01", t: "Descarga DEADHOPE_Launcher_Instalador_Jugadores (.rar o .zip)", d: 15 },
    { n: "02", t: "Ten Steam abierto y ejecuta DEADHOPE_Launcher.exe", d: 140 },
    { n: "03", t: "Descarga y actualiza solo los 37 mods (ID 3847813996)", d: 280 },
    { n: "04", t: "Pulsa JUGAR AHORA y entra directo a 164.152.122.87:2302", d: 450 },
  ];

  return (
    <AbsoluteFill>
      <KenBurnsBg src="assets/deadhope_6.jpg" durationInFrames={scene.durationInFrames} overlayOpacity={0.82} />
      <AbsoluteFill style={{ padding: "70px 84px 120px" }}>
        <SectionTitle
          eyebrow="GUÍA RÁPIDA // CÓMO ENTRAR SIN ERRORES"
          title="ÚNETE EN 1 CLIC CON DEADHOPE LAUNCHER"
          accent="#2ECC71"
        />

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.05fr", gap: 34, alignItems: "center", flex: 1 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 15 }}>
            {steps.map((s) => (
              <Card key={s.n} accent="#2ECC71" delay={s.d} style={{ padding: "16px 22px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                  <div
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 22,
                      fontWeight: 900,
                      color: "#090B0E",
                      background: "#4CE08A",
                      borderRadius: 6,
                      padding: "6px 12px",
                    }}
                  >
                    PASO {s.n}
                  </div>
                  <div style={{ fontFamily: FONT_UI, fontSize: 22, fontWeight: 600, color: "#F2F6FC" }}>{s.t}</div>
                </div>
              </Card>
            ))}
          </div>

          <div
            style={{
              background: "rgba(11, 14, 20, 0.96)",
              border: "1px solid #2A3140",
              borderRadius: 10,
              padding: 26,
              boxShadow: "0 24px 70px rgba(0,0,0,0.8)",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontFamily: FONT_MONO,
                fontSize: 15,
                color: "#8E99AD",
                borderBottom: "1px solid #202633",
                paddingBottom: 10,
                marginBottom: 18,
              }}
            >
              <span>DAYZ // DEADHOPE AUTO-LAUNCHER</span>
              <span style={{ color: "#4CE08A" }}>● 164.152.122.87:2302</span>
            </div>

            <div style={{ fontFamily: FONT_HEAD, fontSize: 48, color: "#FFFFFF", letterSpacing: 2 }}>DEADHOPE</div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 15, color: "#D4202B", marginBottom: 18 }}>
              DEER ISLE · AUTO-INSTALADOR Y ACTUALIZADOR · 37 MODS
            </div>

            <div
              style={{
                background: "#131722",
                borderLeft: "4px solid #D4202B",
                padding: "14px 16px",
                borderRadius: 4,
                marginBottom: 16,
              }}
            >
              <div
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 18,
                  fontWeight: 700,
                  color: isReady ? "#4CE08A" : "#F5B942",
                  marginBottom: 8,
                }}
              >
                {isReady
                  ? "37 / 37 MODS AL DÍA · LISTO PARA JUGAR"
                  : `ACTUALIZANDO DESDE STEAM WORKSHOP (${Math.round(dlPct)}%)`}
              </div>
              <div style={{ height: 10, background: "#1F2432", borderRadius: 4, overflow: "hidden" }}>
                <div
                  style={{
                    height: "100%",
                    width: `${dlPct}%`,
                    background: isReady ? "#2ECC71" : "#F5B942",
                  }}
                />
              </div>
            </div>

            <div style={{ fontFamily: FONT_UI, fontSize: 16, color: "#B8C4D4", lineHeight: 1.65, marginBottom: 18 }}>
              ✓ Carga rápida sin mundo de menú (-world=empty -nosplash){"\n"}
              ✓ Multihilo CPU y memoria optimizada{"\n"}
              ✓ Detector automático de cambios en Steam Workshop
            </div>

            <div style={{ display: "flex", justifyContent: "flex-end", gap: 12 }}>
              <div
                style={{
                  background: "#1C212D",
                  border: "1px solid #353C4D",
                  padding: "12px 22px",
                  borderRadius: 4,
                  fontFamily: FONT_MONO,
                  fontSize: 16,
                  color: "#E4EAF4",
                }}
              >
                VERIFICAR
              </div>
              <div
                style={{
                  background: isReady ? "#C81E28" : "#3E2328",
                  border: "1px solid #E63943",
                  padding: "12px 34px",
                  borderRadius: 4,
                  fontFamily: FONT_HEAD,
                  fontSize: 20,
                  color: "#FFFFFF",
                }}
              >
                {isReady ? "JUGAR AHORA" : "SINCRONIZANDO..."}
              </div>
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ============================================================================
// ESCENA 7: NOVEDADES EN CARGA, SIN WIPE Y CIERRE
// ============================================================================
const SceneCierre: React.FC<{ scene: SceneMeta }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame: Math.max(0, frame - 15), fps, config: { damping: 14, stiffness: 100 } });

  return (
    <AbsoluteFill>
      <KenBurnsBg src="assets/deadhope_1.jpg" durationInFrames={scene.durationInFrames} overlayOpacity={0.76} />
      <AbsoluteFill style={{ padding: "84px 96px 120px", justifyContent: "space-between" }}>
        <SectionTitle
          eyebrow="ACTUALIZACIONES CONTINUAS SIN PERDER TU PROGRESO"
          title="NOVEDADES EN PANTALLA · CERO WIPE EN PARCHES"
          accent="#F5B942"
        />

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 28, opacity: pop }}>
          <Card accent="#D4202B" delay={15}>
            <div style={{ fontFamily: FONT_HEAD, fontSize: 30, color: "#FFFFFF", marginBottom: 10 }}>
              INFORMADO DESDE QUE CARGAS
            </div>
            <div style={{ fontFamily: FONT_UI, fontSize: 22, color: "#D6DFEB", lineHeight: 1.5 }}>
              • Resumen de novedades directo en la pantalla de carga{"\n"}
              • Avisos globales por chat antes de cada reinicio{"\n"}
              • Tus bases, personajes, vehículos y HRN siempre a salvo
            </div>
          </Card>

          <Card accent="#2ECC71" delay={40} style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <div style={{ fontFamily: FONT_MONO, fontSize: 18, color: "#4CE08A", letterSpacing: 2 }}>
              CONÉCTATE HOY MISMO
            </div>
            <div style={{ fontFamily: FONT_HEAD, fontSize: 48, color: "#FFFFFF", marginTop: 8 }}>
              DEADHOPE · DEER ISLE
            </div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 28, color: "#F5B942", marginTop: 10 }}>
              IP: 164.152.122.87:2302
            </div>
            <div style={{ fontFamily: FONT_UI, fontSize: 20, color: "#C5D0E0", marginTop: 8 }}>
              Sin contraseña · Workshop ID 3847813996 · LATAM &gt; EUA
            </div>
          </Card>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ============================================================================
// COMPOSICIÓN PRINCIPAL CON AUDIO + SUBTÍTULOS / BARRA DE PROGRESO
// ============================================================================
export const DeadHopeShowcase: React.FC = () => {
  const frame = useCurrentFrame();
  const totalPct = Math.min(100, (frame / manifest.totalFrames) * 100);
  const activeIdx = Math.max(
    0,
    manifest.scenes.findIndex((s) => frame >= s.from && frame < s.from + s.durationInFrames)
  );
  const activeScene = manifest.scenes[activeIdx] || manifest.scenes[0];

  const renderScene = (sc: SceneMeta) => {
    switch (sc.id) {
      case "01_intro":
        return <SceneIntro scene={sc} />;
      case "02_economia":
        return <SceneEconomia scene={sc} />;
      case "03_hud":
        return <SceneHud scene={sc} />;
      case "04_amenazas":
        return <SceneAmenazas scene={sc} />;
      case "05_endgame":
        return <SceneEndgame scene={sc} />;
      case "06_como_unirse":
        return <SceneComoUnirse scene={sc} />;
      default:
        return <SceneCierre scene={sc} />;
    }
  };

  return (
    <AbsoluteFill style={{ backgroundColor: "#080A0E", whiteSpace: "pre-line" }}>
      <Audio src={staticFile("audio/bgm.mp3")} volume={0.22} />

      {manifest.scenes.map((sc) => (
        <Sequence key={sc.id} from={sc.from} durationInFrames={sc.durationInFrames}>
          {renderScene(sc)}
          <Audio src={staticFile(sc.file)} volume={1.0} />
        </Sequence>
      ))}

      {/* Footer barra de capítulo y voz activa */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: 68,
          background: "rgba(8, 10, 14, 0.92)",
          borderTop: "1px solid rgba(255,255,255,0.09)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 44px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ width: 10, height: 10, borderRadius: 5, background: "#D4202B" }} />
          <span style={{ fontFamily: FONT_MONO, fontSize: 17, color: "#E6ECF5", fontWeight: 700 }}>
            DEADHOPE // DEER ISLE
          </span>
          <span style={{ fontFamily: FONT_MONO, fontSize: 15, color: "#8C98AB" }}>
            CAPÍTULO {activeIdx + 1}/{manifest.scenes.length} ·{" "}
            {activeScene.voice.includes("Jorge") ? "VOZ NARRADOR" : "GUÍA TÁCTICA"}
          </span>
        </div>

        <div style={{ fontFamily: FONT_MONO, fontSize: 17, color: "#F5B942", fontWeight: 700 }}>
          164.152.122.87:2302 · SIN WIPE · DEADHOPE_Launcher.exe
        </div>

        <div
          style={{
            position: "absolute",
            left: 0,
            bottom: 0,
            height: 4,
            width: `${totalPct}%`,
            background: "linear-gradient(90deg, #D4202B 0%, #F5B942 100%)",
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
