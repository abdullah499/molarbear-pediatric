/* global React */
const { useState } = React;

// ============================================================
// Shared UI primitives
// ============================================================

function Swatch({ color, name, hex, textColor = "#1a1a1a" }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      <div
        style={{
          width: 64,
          height: 64,
          background: color,
          borderRadius: 12,
          boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.04)",
        }}
      />
      <div style={{ fontSize: 11, fontWeight: 600, color: textColor, lineHeight: 1.2 }}>{name}</div>
      <div style={{ fontSize: 10, fontFamily: "ui-monospace, monospace", color: textColor, opacity: 0.55 }}>{hex}</div>
    </div>
  );
}

function TypeSample({ family, weight = 700, size, label, color = "#1a1a1a", text }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
      <div style={{ fontSize: 10, fontFamily: "ui-monospace, monospace", color, opacity: 0.55, textTransform: "uppercase", letterSpacing: 0.6 }}>{label}</div>
      <div style={{ fontFamily: family, fontWeight: weight, fontSize: size, color, lineHeight: 1.05, letterSpacing: -0.01 }}>{text}</div>
    </div>
  );
}

function Section({ label, children, color = "#1a1a1a" }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <div
        style={{
          fontSize: 10,
          fontFamily: "ui-monospace, monospace",
          color,
          opacity: 0.55,
          textTransform: "uppercase",
          letterSpacing: 1.2,
          borderTop: `1px solid ${color}`,
          paddingTop: 8,
          opacity: 0.7,
        }}
      >
        {label}
      </div>
      {children}
    </div>
  );
}

// ============================================================
// Brand 1 — MOLAR BEAR
// Playful pun-name, mascot-led, warm cream + bear-brown + soft coral
// ============================================================

function BrandMolarBear() {
  const bg = "#FFF6E8";
  const ink = "#2A1810";
  const brown = "#A0522D";
  const coral = "#F4845F";
  const mint = "#6FCFB2";

  return (
    <div style={{ width: 1280, height: 880, background: bg, color: ink, padding: 64, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, fontFamily: "'Nunito', system-ui, sans-serif" }}>
      {/* LEFT: hero brand mark */}
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
        <div>
          <div style={{ fontSize: 10, fontFamily: "ui-monospace, monospace", letterSpacing: 1.4, textTransform: "uppercase", opacity: 0.55 }}>Option 01 — Mascot-led</div>
          <div style={{ marginTop: 8, fontSize: 13, opacity: 0.7, lineHeight: 1.4, maxWidth: 360 }}>
            Pun-name + a friendly bear character. Kids fall in love with the mascot; parents trust the warm, professional palette.
          </div>
        </div>

        {/* Big logo lockup */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 24 }}>
          {/* Bear mark */}
          <svg width="220" height="220" viewBox="0 0 220 220">
            {/* Ears */}
            <circle cx="55" cy="55" r="28" fill={brown} />
            <circle cx="165" cy="55" r="28" fill={brown} />
            <circle cx="55" cy="55" r="14" fill={coral} />
            <circle cx="165" cy="55" r="14" fill={coral} />
            {/* Head */}
            <circle cx="110" cy="115" r="75" fill={brown} />
            {/* Snout */}
            <ellipse cx="110" cy="140" rx="40" ry="32" fill="#F4D8B8" />
            {/* Eyes */}
            <circle cx="85" cy="105" r="7" fill={ink} />
            <circle cx="135" cy="105" r="7" fill={ink} />
            <circle cx="87" cy="103" r="2" fill="#fff" />
            <circle cx="137" cy="103" r="2" fill="#fff" />
            {/* Nose */}
            <ellipse cx="110" cy="130" rx="8" ry="6" fill={ink} />
            {/* Tooth smile */}
            <path d="M 90 150 Q 110 168 130 150" stroke={ink} strokeWidth="3" fill="none" strokeLinecap="round" />
            <rect x="105" y="152" width="10" height="13" rx="2" fill="#fff" stroke={ink} strokeWidth="2" />
          </svg>

          <div>
            <div style={{ fontFamily: "'Fredoka', 'Nunito', sans-serif", fontWeight: 700, fontSize: 64, lineHeight: 0.95, letterSpacing: -1 }}>Molar Bear</div>
            <div style={{ marginTop: 6, fontSize: 13, letterSpacing: 4, textTransform: "uppercase", opacity: 0.6 }}>Pediatric Dental Co.</div>
          </div>
        </div>

        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {["Brave", "Warm", "Punny", "Mascot-first"].map((t) => (
            <span key={t} style={{ padding: "6px 12px", border: `1px solid ${ink}`, borderRadius: 999, fontSize: 11, fontWeight: 600 }}>{t}</span>
          ))}
        </div>
      </div>

      {/* RIGHT: system */}
      <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
        <Section label="Type system" color={ink}>
          <TypeSample family="'Fredoka', 'Nunito', sans-serif" weight={600} size={56} label="Display — Fredoka" text="Hi, kid!" color={ink} />
          <TypeSample family="'Nunito', sans-serif" weight={700} size={22} label="Body — Nunito" text="No-cavity superhero squad." color={ink} />
        </Section>

        <Section label="Palette" color={ink}>
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            <Swatch color={bg} name="Honey Cream" hex="#FFF6E8" />
            <Swatch color={ink} name="Den Brown" hex="#2A1810" />
            <Swatch color={brown} name="Bear Fur" hex="#A0522D" />
            <Swatch color={coral} name="Coral Cheek" hex="#F4845F" />
            <Swatch color={mint} name="Mint Floss" hex="#6FCFB2" />
          </div>
        </Section>

        <Section label="In context" color={ink}>
          <div style={{ display: "flex", gap: 12 }}>
            {/* Button */}
            <button style={{ background: coral, color: "#fff", border: 0, padding: "14px 22px", borderRadius: 999, fontFamily: "'Fredoka', sans-serif", fontWeight: 600, fontSize: 16, cursor: "pointer", boxShadow: "0 4px 0 #c75a3a" }}>Book a visit →</button>
            <button style={{ background: "transparent", color: ink, border: `2px solid ${ink}`, padding: "12px 22px", borderRadius: 999, fontFamily: "'Fredoka', sans-serif", fontWeight: 600, fontSize: 16, cursor: "pointer" }}>Meet the team</button>
          </div>
          {/* Card */}
          <div style={{ background: "#fff", borderRadius: 24, padding: 20, display: "flex", gap: 14, alignItems: "center", boxShadow: "0 8px 24px rgba(42,24,16,0.06)" }}>
            <div style={{ width: 48, height: 48, borderRadius: 16, background: mint, display: "grid", placeItems: "center", fontSize: 22 }}>🦷</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 800, fontSize: 16 }}>First visit pack</div>
              <div style={{ fontSize: 13, opacity: 0.65, marginTop: 2 }}>Sticker, brush + bravery badge.</div>
            </div>
            <div style={{ fontSize: 18, fontWeight: 800, color: coral }}>Free</div>
          </div>
        </Section>
      </div>
    </div>
  );
}

// ============================================================
// Brand 2 — SPROUT
// Botanical / organic, calm, "growing smiles" — sage + cream + sunshine
// ============================================================

function BrandSprout() {
  const bg = "#F4F1E8";
  const ink = "#1F3A2E";
  const sage = "#7BA88D";
  const sun = "#F2C94C";
  const blush = "#E8A8A0";

  return (
    <div style={{ width: 1280, height: 880, background: bg, color: ink, padding: 64, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, fontFamily: "'Inter', system-ui, sans-serif" }}>
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
        <div>
          <div style={{ fontSize: 10, fontFamily: "ui-monospace, monospace", letterSpacing: 1.4, textTransform: "uppercase", opacity: 0.55 }}>Option 02 — Botanical & calm</div>
          <div style={{ marginTop: 8, fontSize: 13, opacity: 0.7, lineHeight: 1.4, maxWidth: 360 }}>
            Less cartoony, more "Goop for kids." Quiet confidence — appeals to parents browsing late at night. Kids still find it warm via the soft colors and friendly type.
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 24 }}>
          {/* Sprout mark — a tooth that is also a leaf */}
          <svg width="200" height="220" viewBox="0 0 200 220">
            {/* Stem */}
            <path d="M 100 200 Q 100 160 100 130" stroke={sage} strokeWidth="6" fill="none" strokeLinecap="round" />
            {/* Left leaf */}
            <path d="M 100 165 Q 60 155 50 130 Q 80 130 100 155 Z" fill={sage} />
            {/* Right leaf */}
            <path d="M 100 145 Q 145 138 155 110 Q 120 112 100 135 Z" fill={sage} opacity="0.7" />
            {/* Tooth as the bud */}
            <path d="M 70 80 Q 70 40 100 30 Q 130 40 130 80 Q 130 110 115 125 Q 100 135 85 125 Q 70 110 70 80 Z" fill="#fff" stroke={ink} strokeWidth="3" />
            {/* Tiny smile on tooth */}
            <path d="M 87 88 Q 100 96 113 88" stroke={ink} strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <circle cx="88" cy="75" r="2.5" fill={ink} />
            <circle cx="112" cy="75" r="2.5" fill={ink} />
            {/* Sun dot */}
            <circle cx="160" cy="50" r="14" fill={sun} />
          </svg>

          <div>
            <div style={{ fontFamily: "'DM Serif Display', Georgia, serif", fontWeight: 400, fontSize: 80, lineHeight: 0.9, letterSpacing: -2, fontStyle: "italic" }}>Sprout</div>
            <div style={{ marginTop: 6, fontSize: 11, letterSpacing: 5, textTransform: "uppercase", opacity: 0.55, fontWeight: 600 }}>Pediatric Dentistry</div>
          </div>
        </div>

        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {["Calm", "Trustworthy", "Botanical", "Parent-led"].map((t) => (
            <span key={t} style={{ padding: "6px 12px", border: `1px solid ${ink}`, borderRadius: 999, fontSize: 11, fontWeight: 500 }}>{t}</span>
          ))}
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
        <Section label="Type system" color={ink}>
          <TypeSample family="'DM Serif Display', Georgia, serif" weight={400} size={56} label="Display — DM Serif Italic" text="Growing smiles." color={ink} />
          <TypeSample family="'Inter', sans-serif" weight={500} size={20} label="Body — Inter" text="Care that grows with your child." color={ink} />
        </Section>

        <Section label="Palette" color={ink}>
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            <Swatch color={bg} name="Linen" hex="#F4F1E8" />
            <Swatch color={ink} name="Forest" hex="#1F3A2E" />
            <Swatch color={sage} name="Sage" hex="#7BA88D" />
            <Swatch color={sun} name="Sunshine" hex="#F2C94C" />
            <Swatch color={blush} name="Blush" hex="#E8A8A0" />
          </div>
        </Section>

        <Section label="In context" color={ink}>
          <div style={{ display: "flex", gap: 12 }}>
            <button style={{ background: ink, color: bg, border: 0, padding: "14px 24px", borderRadius: 6, fontWeight: 600, fontSize: 14, cursor: "pointer", letterSpacing: 0.3 }}>Book a visit →</button>
            <button style={{ background: "transparent", color: ink, border: `1px solid ${ink}`, padding: "13px 24px", borderRadius: 6, fontWeight: 600, fontSize: 14, cursor: "pointer" }}>Meet the team</button>
          </div>
          <div style={{ background: "#fff", borderRadius: 12, padding: 22, display: "flex", gap: 14, alignItems: "center", boxShadow: "0 1px 0 rgba(31,58,46,0.08)" }}>
            <div style={{ width: 44, height: 44, borderRadius: 8, background: sage, display: "grid", placeItems: "center", color: "#fff", fontFamily: "'DM Serif Display', serif", fontSize: 22 }}>S</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600, fontSize: 15 }}>First visit</div>
              <div style={{ fontSize: 13, opacity: 0.65, marginTop: 2 }}>For ages 1-4 — gentle introduction.</div>
            </div>
            <div style={{ fontSize: 14, fontWeight: 600 }}>Book →</div>
          </div>
        </Section>
      </div>
    </div>
  );
}

// ============================================================
// Brand 3 — POP
// Bold, contemporary, almost-toy-like. High contrast, big shapes.
// "Like a kids brand designed by Mailchimp"
// ============================================================

function BrandPop() {
  const bg = "#FFFCF5";
  const ink = "#0F0F0F";
  const grape = "#7B5BE6";
  const tang = "#FF7849";
  const sky = "#5BC0EB";

  return (
    <div style={{ width: 1280, height: 880, background: bg, color: ink, padding: 64, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, fontFamily: "'Space Grotesk', system-ui, sans-serif" }}>
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", position: "relative" }}>
        {/* Floating shapes */}
        <div style={{ position: "absolute", top: 40, right: 20, width: 60, height: 60, background: sky, borderRadius: "50%" }} />
        <div style={{ position: "absolute", bottom: 120, right: 60, width: 36, height: 36, background: tang, transform: "rotate(15deg)" }} />

        <div>
          <div style={{ fontSize: 10, fontFamily: "ui-monospace, monospace", letterSpacing: 1.4, textTransform: "uppercase", opacity: 0.55 }}>Option 03 — Bold & contemporary</div>
          <div style={{ marginTop: 8, fontSize: 13, opacity: 0.7, lineHeight: 1.4, maxWidth: 360 }}>
            High-contrast, big shapes, geometric. Looks more like a beloved kids toy brand than a clinic — but still clean enough that parents take it seriously.
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 24, position: "relative", zIndex: 1 }}>
          {/* Pop mark — geometric tooth */}
          <svg width="200" height="200" viewBox="0 0 200 200">
            <rect x="0" y="0" width="200" height="200" rx="40" fill={grape} />
            {/* Tooth shape geometric */}
            <path d="M 60 60 L 140 60 Q 150 60 150 80 L 150 130 Q 150 150 130 155 Q 120 158 115 145 L 110 130 Q 105 122 100 122 Q 95 122 90 130 L 85 145 Q 80 158 70 155 Q 50 150 50 130 L 50 80 Q 50 60 60 60 Z" fill="#fff" />
            {/* Eyes */}
            <circle cx="85" cy="95" r="6" fill={ink} />
            <circle cx="115" cy="95" r="6" fill={ink} />
            {/* Smile */}
            <path d="M 80 110 Q 100 122 120 110" stroke={ink} strokeWidth="4" fill="none" strokeLinecap="round" />
            {/* Cheeks */}
            <circle cx="72" cy="108" r="4" fill={tang} opacity="0.7" />
            <circle cx="128" cy="108" r="4" fill={tang} opacity="0.7" />
          </svg>

          <div>
            <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: 96, lineHeight: 0.85, letterSpacing: -4 }}>Pop<span style={{ color: tang }}>.</span></div>
            <div style={{ marginTop: 6, fontSize: 11, letterSpacing: 4, textTransform: "uppercase", opacity: 0.6, fontWeight: 600 }}>Kids Dental Studio</div>
          </div>
        </div>

        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {["Bold", "Geometric", "Energetic", "Toy-shop"].map((t) => (
            <span key={t} style={{ padding: "6px 12px", background: ink, color: bg, borderRadius: 4, fontSize: 11, fontWeight: 600 }}>{t}</span>
          ))}
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
        <Section label="Type system" color={ink}>
          <TypeSample family="'Space Grotesk', sans-serif" weight={700} size={64} label="Display — Space Grotesk" text="Pop in!" color={ink} />
          <TypeSample family="'Space Grotesk', sans-serif" weight={400} size={20} label="Body — Space Grotesk" text="Dentistry, but actually fun." color={ink} />
        </Section>

        <Section label="Palette" color={ink}>
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            <Swatch color={bg} name="Paper" hex="#FFFCF5" />
            <Swatch color={ink} name="Ink" hex="#0F0F0F" />
            <Swatch color={grape} name="Grape" hex="#7B5BE6" />
            <Swatch color={tang} name="Tangerine" hex="#FF7849" />
            <Swatch color={sky} name="Sky" hex="#5BC0EB" />
          </div>
        </Section>

        <Section label="In context" color={ink}>
          <div style={{ display: "flex", gap: 12 }}>
            <button style={{ background: ink, color: bg, border: 0, padding: "16px 26px", borderRadius: 4, fontWeight: 700, fontSize: 15, cursor: "pointer" }}>Book a visit ↗</button>
            <button style={{ background: tang, color: ink, border: 0, padding: "16px 26px", borderRadius: 4, fontWeight: 700, fontSize: 15, cursor: "pointer" }}>Meet the team</button>
          </div>
          <div style={{ background: grape, color: "#fff", borderRadius: 12, padding: 22, display: "flex", gap: 14, alignItems: "center" }}>
            <div style={{ width: 44, height: 44, borderRadius: "50%", background: sky, display: "grid", placeItems: "center", color: ink, fontWeight: 800, fontSize: 18 }}>!</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700, fontSize: 16 }}>New patient bonus</div>
              <div style={{ fontSize: 13, opacity: 0.85, marginTop: 2 }}>Free toothbrush + sticker pack.</div>
            </div>
            <div style={{ fontSize: 15, fontWeight: 700, color: tang }}>Claim →</div>
          </div>
        </Section>
      </div>
    </div>
  );
}

// ============================================================
// Brand 4 — LITTLE REEF
// Aquatic / undersea theme. Calming + adventurous. Tons of room for animation.
// ============================================================

function BrandLittleReef() {
  const bg = "#EAF6F8";
  const ink = "#0B3540";
  const teal = "#2E8B9B";
  const coral = "#FF8B7A";
  const sand = "#F7DDA5";

  return (
    <div style={{ width: 1280, height: 880, background: bg, color: ink, padding: 64, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", position: "relative" }}>
        {/* Bubble pattern */}
        <div style={{ position: "absolute", top: 80, right: 30, width: 18, height: 18, borderRadius: "50%", border: `2px solid ${teal}`, opacity: 0.4 }} />
        <div style={{ position: "absolute", top: 130, right: 80, width: 10, height: 10, borderRadius: "50%", border: `2px solid ${teal}`, opacity: 0.4 }} />
        <div style={{ position: "absolute", top: 180, right: 50, width: 14, height: 14, borderRadius: "50%", border: `2px solid ${teal}`, opacity: 0.4 }} />

        <div>
          <div style={{ fontSize: 10, fontFamily: "ui-monospace, monospace", letterSpacing: 1.4, textTransform: "uppercase", opacity: 0.55 }}>Option 04 — Undersea adventure</div>
          <div style={{ marginTop: 8, fontSize: 13, opacity: 0.7, lineHeight: 1.4, maxWidth: 360 }}>
            Reef metaphor: each provider is a "guide," each treatment a "dive." Animatable bubbles, gentle waves — kids stay engaged scrolling, parents enjoy the calm.
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 24 }}>
          {/* Wave + tooth fish */}
          <svg width="220" height="200" viewBox="0 0 220 200">
            {/* Water arc */}
            <path d="M 0 160 Q 55 130 110 160 T 220 160" stroke={teal} strokeWidth="3" fill="none" opacity="0.5" />
            <path d="M 0 175 Q 55 145 110 175 T 220 175" stroke={teal} strokeWidth="3" fill="none" opacity="0.3" />
            {/* Tooth-fish */}
            <g transform="translate(60, 50)">
              {/* Tail */}
              <path d="M -15 50 L -35 30 L -35 70 Z" fill={coral} />
              {/* Tooth body */}
              <path d="M 0 20 Q 0 -10 40 -10 Q 80 -10 80 20 Q 80 50 65 75 Q 55 85 40 75 Q 25 85 15 75 Q 0 50 0 20 Z" fill="#fff" stroke={ink} strokeWidth="3" />
              {/* Eye */}
              <circle cx="55" cy="20" r="6" fill={ink} />
              <circle cx="57" cy="18" r="2" fill="#fff" />
              {/* Smile */}
              <path d="M 35 35 Q 45 42 55 35" stroke={ink} strokeWidth="2.5" fill="none" strokeLinecap="round" />
              {/* Fin */}
              <path d="M 25 0 Q 35 -15 45 0 Z" fill={coral} />
            </g>
            {/* Bubbles */}
            <circle cx="160" cy="60" r="8" fill="none" stroke={teal} strokeWidth="2" />
            <circle cx="180" cy="90" r="5" fill="none" stroke={teal} strokeWidth="2" />
            <circle cx="170" cy="110" r="3" fill="none" stroke={teal} strokeWidth="2" />
          </svg>

          <div>
            <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 76, lineHeight: 0.9, letterSpacing: -2.5 }}>Little Reef</div>
            <div style={{ marginTop: 6, fontSize: 11, letterSpacing: 5, textTransform: "uppercase", opacity: 0.55, fontWeight: 600 }}>Pediatric Dentistry</div>
          </div>
        </div>

        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {["Calm", "Adventurous", "Animatable", "Distinctive"].map((t) => (
            <span key={t} style={{ padding: "6px 12px", background: "#fff", color: ink, borderRadius: 999, fontSize: 11, fontWeight: 600, boxShadow: "0 0 0 1px rgba(11,53,64,0.1)" }}>{t}</span>
          ))}
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
        <Section label="Type system" color={ink}>
          <TypeSample family="'Plus Jakarta Sans', sans-serif" weight={800} size={56} label="Display — Plus Jakarta" text="Dive in!" color={ink} />
          <TypeSample family="'Plus Jakarta Sans', sans-serif" weight={500} size={20} label="Body — Plus Jakarta" text="Brave little explorers welcome." color={ink} />
        </Section>

        <Section label="Palette" color={ink}>
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            <Swatch color={bg} name="Shallow" hex="#EAF6F8" />
            <Swatch color={ink} name="Deep" hex="#0B3540" />
            <Swatch color={teal} name="Reef Teal" hex="#2E8B9B" />
            <Swatch color={coral} name="Coral" hex="#FF8B7A" />
            <Swatch color={sand} name="Sand" hex="#F7DDA5" />
          </div>
        </Section>

        <Section label="In context" color={ink}>
          <div style={{ display: "flex", gap: 12 }}>
            <button style={{ background: coral, color: "#fff", border: 0, padding: "14px 24px", borderRadius: 999, fontWeight: 700, fontSize: 15, cursor: "pointer", boxShadow: "0 6px 16px rgba(255,139,122,0.4)" }}>Book a visit →</button>
            <button style={{ background: "transparent", color: ink, border: `2px solid ${ink}`, padding: "12px 24px", borderRadius: 999, fontWeight: 700, fontSize: 15, cursor: "pointer" }}>Meet the team</button>
          </div>
          <div style={{ background: "#fff", borderRadius: 20, padding: 20, display: "flex", gap: 14, alignItems: "center", border: `1px solid rgba(11,53,64,0.08)` }}>
            <div style={{ width: 48, height: 48, borderRadius: "50%", background: teal, display: "grid", placeItems: "center", color: "#fff", fontSize: 20 }}>🫧</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700, fontSize: 15 }}>First dive (ages 1-4)</div>
              <div style={{ fontSize: 13, opacity: 0.65, marginTop: 2 }}>Gentle intro + bubble blower keepsake.</div>
            </div>
            <div style={{ fontSize: 14, fontWeight: 700, color: coral }}>Free</div>
          </div>
        </Section>
      </div>
    </div>
  );
}

// ============================================================
// Intro / cover artboard
// ============================================================
function Cover() {
  return (
    <div style={{ width: 1280, height: 880, background: "#0F1115", color: "#fff", padding: 80, display: "flex", flexDirection: "column", justifyContent: "space-between", fontFamily: "'Inter', system-ui, sans-serif" }}>
      <div>
        <div style={{ fontSize: 12, fontFamily: "ui-monospace, monospace", letterSpacing: 2, textTransform: "uppercase", opacity: 0.45 }}>Step 01 of 11 — Brand identity</div>
        <div style={{ marginTop: 24, fontSize: 90, fontWeight: 700, lineHeight: 0.95, letterSpacing: -3, maxWidth: 980 }}>Pick a pediatric dental brand.</div>
        <div style={{ marginTop: 28, fontSize: 20, lineHeight: 1.5, maxWidth: 720, opacity: 0.75 }}>
          Four original directions — name, logo, palette, type, and a small-component preview. Each one is built to scale across all 7 pages: Home, Services, About, Insurance Checker, Reviews, Blog, Contact.
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24 }}>
        {[
          { n: "01", name: "Molar Bear", desc: "Mascot-led. Pun-name. Warm cream.", color: "#F4845F" },
          { n: "02", name: "Sprout", desc: "Botanical. Calm. Parent-led.", color: "#7BA88D" },
          { n: "03", name: "Pop.", desc: "Bold geometric toy-shop.", color: "#7B5BE6" },
          { n: "04", name: "Little Reef", desc: "Undersea adventure. Animatable.", color: "#2E8B9B" },
        ].map((b) => (
          <div key={b.n} style={{ background: "#1A1D24", padding: 20, borderRadius: 12, borderTop: `3px solid ${b.color}` }}>
            <div style={{ fontFamily: "ui-monospace, monospace", fontSize: 11, opacity: 0.5 }}>{b.n}</div>
            <div style={{ marginTop: 8, fontSize: 22, fontWeight: 700 }}>{b.name}</div>
            <div style={{ marginTop: 6, fontSize: 13, opacity: 0.65, lineHeight: 1.4 }}>{b.desc}</div>
          </div>
        ))}
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", fontSize: 12, opacity: 0.5, fontFamily: "ui-monospace, monospace" }}>
        <div>Pediatric Dental — Multi-Provider package</div>
        <div>After you pick → I build the home page next.</div>
      </div>
    </div>
  );
}

// ============================================================
// Mount on canvas
// ============================================================
function App() {
  return (
    <DesignCanvas title="Pediatric Dental — Brand Identity Exploration" initialZoom={0.5}>
      <DCSection id="intro" title="Overview">
        <DCArtboard id="cover" label="Cover · Step 01" width={1280} height={880}>
          <Cover />
        </DCArtboard>
      </DCSection>

      <DCSection id="options" title="Four directions">
        <DCArtboard id="molar-bear" label="01 — Molar Bear · mascot-led" width={1280} height={880}>
          <BrandMolarBear />
        </DCArtboard>
        <DCArtboard id="sprout" label="02 — Sprout · botanical & calm" width={1280} height={880}>
          <BrandSprout />
        </DCArtboard>
        <DCArtboard id="pop" label="03 — Pop. · bold & contemporary" width={1280} height={880}>
          <BrandPop />
        </DCArtboard>
        <DCArtboard id="little-reef" label="04 — Little Reef · undersea" width={1280} height={880}>
          <BrandLittleReef />
        </DCArtboard>
      </DCSection>
    </DesignCanvas>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
