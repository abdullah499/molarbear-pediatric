/* global React, BearMascot */
const { useState, useMemo } = React;

// ============================================================
// HERO
// ============================================================
function PlanHero({ onBookClick }) {
  return (
    <section style={{ paddingTop: 56, paddingBottom: 40, position: "relative", overflow: "hidden" }} data-screen-label="01 Plan hero">
      <div style={{ position: "absolute", top: 80, left: -120, width: 360, height: 360, borderRadius: "50%", background: "#E8F6F0", filter: "blur(40px)", opacity: 0.8, pointerEvents: "none" }} />
      <div className="container plan-hero" style={{ position: "relative", display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: 48, alignItems: "center" }}>
        <div>
          <div className="eyebrow">Helping patients · 2 of 4</div>
          <h1 style={{ fontSize: "clamp(40px, 6vw, 76px)", lineHeight: 0.98, marginTop: 14, letterSpacing: "-0.03em" }}>
            Get a plan in <span className="wavy">two minutes.</span>
          </h1>
          <p style={{ marginTop: 22, fontSize: 19, maxWidth: 560, color: "#4a3326" }}>
            Tell us about your kid in a few taps and we'll suggest the right starting visit. Then add it up with the cost calculator — insurance estimates included.
          </p>
          <div style={{ marginTop: 26, display: "flex", gap: 12, flexWrap: "wrap" }}>
            <a href="#finder" className="btn btn-coral">Start the finder ↓</a>
            <a href="#calculator" className="btn btn-ghost">Jump to calculator</a>
          </div>
        </div>
        <div style={{ position: "relative" }}>
          <div style={{ background: "#F2C94C", borderRadius: 32, aspectRatio: "1/1", border: "3px solid #2A1810", boxShadow: "10px 10px 0 #2A1810", display: "grid", placeItems: "center", padding: 24 }}>
            <BearMascot pose="peek" size={260} />
          </div>
          <div style={{ position: "absolute", bottom: -16, left: -16, transform: "rotate(-6deg)" }}>
            <div className="sticker" style={{ background: "#6FCFB2" }}>💡 No login. No spam.</div>
          </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 900px) {
          .plan-hero { grid-template-columns: 1fr !important; }
          .plan-hero > div:last-child { max-width: 320px; margin: 0 auto; }
        }
      `}</style>
    </section>
  );
}

// ============================================================
// PERSONALIZED TREATMENT FINDER — multi-step quiz
// ============================================================

const FINDER_STEPS = [
  {
    id: "age",
    title: "How old is your child?",
    sub: "We tailor the visit to your kid's stage.",
    options: [
      { value: "0-2", label: "0–2 years", emoji: "🍼", note: "First-tooth checkup" },
      { value: "3-5", label: "3–5 years", emoji: "🧸", note: "Building habits" },
      { value: "6-9", label: "6–9 years", emoji: "🚲", note: "Permanent molars" },
      { value: "10-13", label: "10–13 years", emoji: "🎒", note: "Pre-teen / ortho" },
      { value: "14-18", label: "14–18 years", emoji: "🎧", note: "Teen care" },
    ],
  },
  {
    id: "concern",
    title: "What's the main reason?",
    sub: "Pick the closest one — we'll figure the rest out together.",
    options: [
      { value: "routine", label: "Just due for a checkup", emoji: "🪥" },
      { value: "first", label: "First-ever dentist visit", emoji: "👋" },
      { value: "pain", label: "They're in pain right now", emoji: "🚨" },
      { value: "cavity", label: "Pretty sure there's a cavity", emoji: "🦷" },
      { value: "ortho", label: "Bite or alignment concern", emoji: "🦴" },
      { value: "anxiety", label: "Last visit didn't go well", emoji: "💛" },
    ],
  },
  {
    id: "urgency",
    title: "How soon do you need to be seen?",
    sub: "We hold same-day slots for pain. The rest is flexible.",
    options: [
      { value: "today", label: "Today — there's pain", emoji: "⚡" },
      { value: "week", label: "This week", emoji: "📅" },
      { value: "month", label: "Within a month", emoji: "🗓️" },
      { value: "flex", label: "Whenever works", emoji: "🌿" },
    ],
  },
  {
    id: "insurance",
    title: "Insurance situation?",
    sub: "We accept most major plans and offer a flat self-pay rate.",
    options: [
      { value: "ppo", label: "Have PPO dental", emoji: "🛡️" },
      { value: "hmo", label: "Have HMO / Medicaid / CHIP", emoji: "🏥" },
      { value: "none", label: "Paying out of pocket", emoji: "💵" },
      { value: "unsure", label: "Not sure", emoji: "🤔" },
    ],
  },
];

function recommend(answers) {
  const { concern, urgency, age } = answers;
  if (concern === "pain" || urgency === "today") {
    return {
      visit: "Same-day emergency visit",
      icon: "🚨",
      blurb: "We'll get you in today. Expect a focused exam, an x-ray of the tooth in question, and a plan you walk out with.",
      duration: "~30 min",
      includes: ["Focused exam", "Targeted x-ray", "Pain relief plan", "Follow-up scheduled"],
      next: { label: "See emergency care", href: "Services.html#service-emerg" },
    };
  }
  if (concern === "first" || age === "0-2") {
    return {
      visit: "Happy First Visit",
      icon: "👋",
      blurb: "A meet-the-team visit. No pressure to do anything they're not ready for — first goal is making it fun.",
      duration: "~25 min",
      includes: ["Office tour", "Sit-in-chair practice", "Knee-to-knee exam", "Brushing demo for caregivers"],
      next: { label: "Learn about first visits", href: "Services.html#service-first" },
    };
  }
  if (concern === "cavity") {
    return {
      visit: "Cavity check + treatment plan",
      icon: "🦷",
      blurb: "Exam + targeted x-ray + photos. If we confirm a cavity we walk you through filling vs. crown vs. watch-and-wait, with costs.",
      duration: "~40 min",
      includes: ["Exam + photos", "1–2 x-rays", "Filling/crown plan", "Same-day filling if simple"],
      next: { label: "Compare treatments", href: "Treatment-Journey.html#compare" },
    };
  }
  if (concern === "ortho") {
    return {
      visit: "Ortho readiness consult",
      icon: "🦴",
      blurb: "We check bite, spacing, and jaw growth — and tell you honestly if it's time for a referral or worth waiting six months.",
      duration: "~30 min",
      includes: ["Bite analysis", "Photos + measurements", "Referral if needed", "No upsell"],
      next: { label: "About ortho referrals", href: "Services.html#service-ortho" },
    };
  }
  if (concern === "anxiety") {
    return {
      visit: "Confidence-rebuild visit",
      icon: "💛",
      blurb: "We start with a tour, take it at their pace, and add laughing gas if they want to try it. Nothing happens without their nod.",
      duration: "~45 min",
      includes: ["Tour first", "Optional nitrous", "Doctor-led pacing", "Parent in room"],
      next: { label: "About sedation", href: "Services.html#service-sed" },
    };
  }
  return {
    visit: "6-month wellness checkup",
    icon: "🪥",
    blurb: "Cleaning, fluoride, exam, and any sealants if their molars are ready. The standard half-year visit.",
    duration: "~45 min",
    includes: ["Cleaning + polish", "Fluoride varnish", "Full exam", "Sealants if indicated"],
    next: { label: "What's in a cleaning", href: "Services.html#service-clean" },
  };
}

function TreatmentFinder({ onBookClick }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});

  const totalSteps = FINDER_STEPS.length;
  const isDone = step >= totalSteps;
  const current = FINDER_STEPS[step] || FINDER_STEPS[0];
  const pct = (Math.min(step, totalSteps) / totalSteps) * 100;

  const choose = (val) => {
    const next = { ...answers, [current.id]: val };
    setAnswers(next);
    setTimeout(() => setStep(step + 1), 180);
  };

  const reset = () => { setStep(0); setAnswers({}); };
  const back = () => setStep(Math.max(0, step - 1));

  const rec = isDone ? recommend(answers) : null;

  return (
    <section id="finder" style={{ paddingTop: 60, paddingBottom: 60, background: "#fff" }} data-screen-label="02 Treatment finder">
      <div className="container">
        <div className="section-head">
          <div className="eyebrow">Personalized treatment finder</div>
          <h2>Four questions. One clear next step.</h2>
        </div>

        <div style={{ background: "#FFF6E8", border: "3px solid #2A1810", borderRadius: 28, boxShadow: "8px 8px 0 #2A1810", overflow: "hidden", maxWidth: 880, marginInline: "auto" }}>
          {/* Progress bar */}
          <div style={{ background: "#FBEED4", padding: "14px 22px", borderBottom: "2px solid #2A1810", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: 12, letterSpacing: 1.4, textTransform: "uppercase", color: "#7a3e22", fontWeight: 700 }}>
              {isDone ? "Recommendation" : `Question ${step + 1} of ${totalSteps}`}
            </div>
            <div style={{ flex: 1, maxWidth: 360, height: 10, background: "#fff", borderRadius: 99, border: "2px solid #2A1810", overflow: "hidden" }}>
              <div style={{ width: `${isDone ? 100 : pct}%`, height: "100%", background: "#F4845F", transition: "width 0.3s" }} />
            </div>
            <button onClick={reset} style={{ background: "transparent", border: 0, fontFamily: "var(--font-mono)", fontSize: 12, letterSpacing: 1, color: "#7a3e22", textTransform: "uppercase", fontWeight: 700 }}>Reset</button>
          </div>

          {/* Body */}
          <div style={{ padding: 32 }}>
            {!isDone && (
              <>
                <h3 style={{ fontSize: 30, fontFamily: "var(--font-display)", letterSpacing: "-0.02em" }}>{current.title}</h3>
                <p style={{ marginTop: 8, color: "#4a3326", fontSize: 16 }}>{current.sub}</p>
                <div style={{ marginTop: 24, display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(190px, 1fr))", gap: 12 }}>
                  {current.options.map((opt) => {
                    const selected = answers[current.id] === opt.value;
                    return (
                      <button key={opt.value} onClick={() => choose(opt.value)}
                        style={{
                          background: selected ? "#F4845F" : "#fff",
                          color: selected ? "#fff" : "#2A1810",
                          border: "2.5px solid #2A1810",
                          borderRadius: 18,
                          padding: "18px 16px",
                          textAlign: "left",
                          boxShadow: selected ? "0 5px 0 #2A1810" : "0 3px 0 #2A1810",
                          transition: "transform 0.1s, box-shadow 0.1s, background 0.1s",
                          cursor: "pointer",
                          display: "flex",
                          flexDirection: "column",
                          gap: 8,
                          minHeight: 96,
                        }}
                        onMouseOver={(e) => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 5px 0 #2A1810"; }}
                        onMouseOut={(e) => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = selected ? "0 5px 0 #2A1810" : "0 3px 0 #2A1810"; }}>
                        <div style={{ fontSize: 28, lineHeight: 1 }}>{opt.emoji}</div>
                        <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 16 }}>{opt.label}</div>
                        {opt.note && <div style={{ fontSize: 12.5, opacity: 0.8, fontFamily: "var(--font-mono)" }}>{opt.note}</div>}
                      </button>
                    );
                  })}
                </div>
                {step > 0 && (
                  <button onClick={back} style={{ marginTop: 22, background: "transparent", border: 0, color: "#7a3e22", fontWeight: 700, fontFamily: "var(--font-display)", fontSize: 14 }}>← Back</button>
                )}
              </>
            )}

            {isDone && rec && (
              <div>
                <div className="eyebrow">Your recommendation</div>
                <div style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: 20, alignItems: "center", marginTop: 8 }} className="rec-head">
                  <div style={{ fontSize: 64, background: "#FBEED4", border: "3px solid #2A1810", borderRadius: 20, width: 96, height: 96, display: "grid", placeItems: "center" }}>{rec.icon}</div>
                  <div>
                    <h3 style={{ fontSize: 32, fontFamily: "var(--font-display)" }}>{rec.visit}</h3>
                    <div style={{ marginTop: 4, fontFamily: "var(--font-mono)", fontSize: 12, letterSpacing: 1.4, textTransform: "uppercase", color: "#7a3e22", fontWeight: 700 }}>Duration: {rec.duration}</div>
                  </div>
                </div>
                <p style={{ marginTop: 20, fontSize: 18, color: "#2A1810", maxWidth: 640 }}>{rec.blurb}</p>

                <div style={{ marginTop: 20, background: "#fff", border: "2px solid #2A1810", borderRadius: 16, padding: "16px 20px" }}>
                  <div className="eyebrow">What's included</div>
                  <ul style={{ margin: "10px 0 0 0", padding: 0, listStyle: "none", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }} className="rec-includes">
                    {rec.includes.map((i) => (
                      <li key={i} style={{ display: "flex", gap: 8, alignItems: "center", fontSize: 15, fontWeight: 500 }}>
                        <span style={{ color: "#6FCFB2", fontWeight: 900, fontSize: 18 }}>✓</span> {i}
                      </li>
                    ))}
                  </ul>
                </div>

                <div style={{ marginTop: 24, display: "flex", gap: 12, flexWrap: "wrap" }}>
                  <button onClick={onBookClick} className="btn btn-coral">Book this visit →</button>
                  <a href={rec.next.href} className="btn btn-ghost">{rec.next.label}</a>
                  <button onClick={reset} className="btn btn-ghost">Start over</button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 600px) {
          .rec-head { grid-template-columns: 1fr !important; gap: 12px !important; }
          .rec-includes { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}

// ============================================================
// CUSTOM COST CALCULATOR
// ============================================================

const COST_ITEMS = [
  { id: "newpatient", label: "New-patient exam", emoji: "👋", base: 95, cov: { ppo: 1.0, hmo: 1.0, medicaid: 1.0, none: 0 } },
  { id: "cleaning", label: "Cleaning + fluoride", emoji: "🪥", base: 110, cov: { ppo: 1.0, hmo: 1.0, medicaid: 1.0, none: 0 } },
  { id: "xray", label: "Digital x-ray set", emoji: "🩻", base: 65, cov: { ppo: 0.9, hmo: 0.8, medicaid: 1.0, none: 0 }, perUnit: false },
  { id: "sealant", label: "Sealant per tooth", emoji: "🛡️", base: 55, cov: { ppo: 0.9, hmo: 0.8, medicaid: 1.0, none: 0 }, perUnit: true, max: 8 },
  { id: "filling", label: "Filling per tooth", emoji: "🦷", base: 220, cov: { ppo: 0.7, hmo: 0.6, medicaid: 0.9, none: 0 }, perUnit: true, max: 4 },
  { id: "crown", label: "Stainless crown per tooth", emoji: "👑", base: 370, cov: { ppo: 0.6, hmo: 0.5, medicaid: 0.8, none: 0 }, perUnit: true, max: 4 },
  { id: "nitrous", label: "Laughing gas (per visit)", emoji: "🌬️", base: 85, cov: { ppo: 0.3, hmo: 0.2, medicaid: 0.5, none: 0 } },
  { id: "extraction", label: "Simple extraction", emoji: "🪛", base: 180, cov: { ppo: 0.7, hmo: 0.6, medicaid: 0.9, none: 0 }, perUnit: true, max: 4 },
];

const INSURANCE_OPTIONS = [
  { id: "ppo", label: "PPO dental", sub: "Delta, MetLife, Cigna, BCBS…" },
  { id: "hmo", label: "HMO dental", sub: "Aetna, United, Humana HMO…" },
  { id: "medicaid", label: "Medicaid / CHIP", sub: "State plan, fully covered" },
  { id: "none", label: "Self-pay", sub: "We offer a 15% same-day discount" },
];

function CostCalculator() {
  const [insurance, setInsurance] = useState("ppo");
  const [selected, setSelected] = useState({ newpatient: 1, cleaning: 1, xray: 1 });

  const toggle = (id) => {
    const item = COST_ITEMS.find((x) => x.id === id);
    setSelected((s) => {
      const next = { ...s };
      if (s[id]) {
        delete next[id];
      } else {
        next[id] = item.perUnit ? 1 : 1;
      }
      return next;
    });
  };

  const setQty = (id, n) => {
    setSelected((s) => {
      const item = COST_ITEMS.find((x) => x.id === id);
      const max = item.max || 1;
      const clamped = Math.max(0, Math.min(max, n));
      const next = { ...s };
      if (clamped === 0) delete next[id];
      else next[id] = clamped;
      return next;
    });
  };

  const { gross, covered, you } = useMemo(() => {
    let g = 0, c = 0;
    Object.entries(selected).forEach(([id, qty]) => {
      const item = COST_ITEMS.find((x) => x.id === id);
      if (!item || !qty) return;
      const lineGross = item.base * qty;
      const lineCov = lineGross * (item.cov[insurance] || 0);
      g += lineGross; c += lineCov;
    });
    let y = g - c;
    if (insurance === "none") y = g * 0.85; // self-pay discount
    return { gross: g, covered: c, you: Math.max(0, y) };
  }, [selected, insurance]);

  const fmt = (n) => `$${Math.round(n).toLocaleString()}`;

  return (
    <section id="calculator" style={{ paddingTop: 80, paddingBottom: 80 }} data-screen-label="03 Cost calculator">
      <div className="container">
        <div className="section-head">
          <div className="eyebrow">Custom cost calculator</div>
          <h2>Estimate your visit before you book.</h2>
          <p>Pick your insurance, check the things you might need. We update the total live. These are typical out-of-pocket ranges — your actual will be verified before the visit.</p>
        </div>

        <div className="cc-grid" style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 28, alignItems: "start" }}>
          {/* LEFT — picker */}
          <div style={{ background: "#fff", border: "3px solid #2A1810", borderRadius: 24, boxShadow: "8px 8px 0 #2A1810", overflow: "hidden" }}>
            {/* Insurance toggle */}
            <div style={{ padding: 22, borderBottom: "2px solid #2A1810", background: "#FBEED4" }}>
              <div className="eyebrow">Insurance</div>
              <div style={{ marginTop: 10, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }} className="cc-ins-grid">
                {INSURANCE_OPTIONS.map((opt) => {
                  const selected = insurance === opt.id;
                  return (
                    <button key={opt.id} onClick={() => setInsurance(opt.id)}
                      style={{
                        background: selected ? "#2A1810" : "#fff",
                        color: selected ? "#FFF6E8" : "#2A1810",
                        border: "2px solid #2A1810",
                        borderRadius: 14,
                        padding: "12px 14px",
                        textAlign: "left",
                        cursor: "pointer",
                      }}>
                      <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 15 }}>{opt.label}</div>
                      <div style={{ fontSize: 12, opacity: 0.75, marginTop: 2 }}>{opt.sub}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Items */}
            <div style={{ padding: 8 }}>
              {COST_ITEMS.map((item) => {
                const qty = selected[item.id] || 0;
                const isOn = qty > 0;
                return (
                  <div key={item.id} style={{
                    display: "grid", gridTemplateColumns: "auto 1fr auto", gap: 14, alignItems: "center",
                    padding: "14px 14px",
                    borderRadius: 14,
                    background: isOn ? "#FFF6E8" : "transparent",
                    transition: "background 0.15s",
                  }}>
                    <button onClick={() => toggle(item.id)} aria-label={isOn ? "Remove" : "Add"} style={{
                      width: 28, height: 28, borderRadius: 8, border: "2.5px solid #2A1810",
                      background: isOn ? "#F4845F" : "#fff",
                      display: "grid", placeItems: "center", padding: 0, cursor: "pointer",
                    }}>
                      {isOn && <span style={{ color: "#fff", fontWeight: 900, fontSize: 16, lineHeight: 1 }}>✓</span>}
                    </button>
                    <button onClick={() => toggle(item.id)} style={{ background: "transparent", border: 0, textAlign: "left", padding: 0, cursor: "pointer", display: "flex", alignItems: "center", gap: 12 }}>
                      <span style={{ fontSize: 22 }}>{item.emoji}</span>
                      <span>
                        <div style={{ fontWeight: 700, fontSize: 15.5, fontFamily: "var(--font-display)" }}>{item.label}</div>
                        <div style={{ fontSize: 12.5, color: "#7a3e22", fontFamily: "var(--font-mono)" }}>${item.base} {item.perUnit ? "ea" : "flat"} · {Math.round((item.cov[insurance] || 0) * 100)}% covered</div>
                      </span>
                    </button>
                    {item.perUnit && isOn ? (
                      <div style={{ display: "flex", alignItems: "center", gap: 6, background: "#fff", border: "2px solid #2A1810", borderRadius: 99, padding: "3px 4px" }}>
                        <button onClick={() => setQty(item.id, qty - 1)} style={{ width: 24, height: 24, borderRadius: 99, border: 0, background: "#FBEED4", fontWeight: 900, cursor: "pointer", padding: 0 }}>−</button>
                        <div style={{ minWidth: 24, textAlign: "center", fontWeight: 700, fontSize: 15 }}>{qty}</div>
                        <button onClick={() => setQty(item.id, qty + 1)} disabled={qty >= (item.max || 1)} style={{ width: 24, height: 24, borderRadius: 99, border: 0, background: "#FBEED4", fontWeight: 900, cursor: "pointer", padding: 0, opacity: qty >= (item.max || 1) ? 0.4 : 1 }}>+</button>
                      </div>
                    ) : (
                      <div style={{ fontFamily: "var(--font-mono)", fontSize: 13, color: "#7a3e22", minWidth: 60, textAlign: "right" }}>{isOn ? fmt(item.base * qty) : ""}</div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT — summary */}
          <div className="cc-sticky" style={{ position: "sticky", top: 100, background: "#F4845F", color: "#fff", border: "3px solid #2A1810", borderRadius: 24, boxShadow: "8px 8px 0 #2A1810", overflow: "hidden" }}>
            <div style={{ padding: "22px 24px", borderBottom: "2px solid rgba(255,255,255,0.2)" }}>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: 12, letterSpacing: 1.4, textTransform: "uppercase", opacity: 0.85, fontWeight: 700 }}>Your estimate</div>
              <div style={{ fontSize: 56, fontFamily: "var(--font-display)", fontWeight: 700, marginTop: 6, lineHeight: 1 }}>{fmt(you)}</div>
              <div style={{ fontSize: 13, opacity: 0.9, marginTop: 6 }}>after {INSURANCE_OPTIONS.find((i) => i.id === insurance).label.toLowerCase()}</div>
            </div>

            <div style={{ padding: "20px 24px", display: "flex", flexDirection: "column", gap: 10, background: "#c75a3a" }}>
              <Row label="Gross treatment cost" value={fmt(gross)} />
              {insurance !== "none" && <Row label="Insurance covers" value={`− ${fmt(covered)}`} />}
              {insurance === "none" && <Row label="Self-pay 15% discount" value={`− ${fmt(gross * 0.15)}`} />}
              <div style={{ height: 1, background: "rgba(255,255,255,0.25)", margin: "4px 0" }} />
              <Row label="You pay (estimate)" value={fmt(you)} bold />
            </div>

            <div style={{ padding: "20px 24px" }}>
              <div style={{ fontSize: 13, opacity: 0.92, lineHeight: 1.5 }}>
                We'll verify your exact coverage before the visit. Payment plans available on totals over $250 — no interest.
              </div>
              <a href="Contact.html" className="btn" style={{ marginTop: 16, background: "#2A1810", color: "#fff", width: "100%", justifyContent: "center", boxShadow: "0 4px 0 #000" }}>Lock in this visit →</a>
            </div>
          </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 920px) {
          .cc-grid { grid-template-columns: 1fr !important; }
          .cc-sticky { position: static !important; }
          .cc-ins-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 460px) {
          .cc-ins-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}

function Row({ label, value, bold }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, fontSize: bold ? 18 : 14.5, fontWeight: bold ? 700 : 500, fontFamily: bold ? "var(--font-display)" : "var(--font-body)" }}>
      <span style={{ opacity: bold ? 1 : 0.95 }}>{label}</span>
      <span style={{ fontVariantNumeric: "tabular-nums" }}>{value}</span>
    </div>
  );
}

// ============================================================
// CTA
// ============================================================
function PlanCTA({ onBookClick }) {
  return (
    <section style={{ paddingTop: 40, paddingBottom: 40 }} data-screen-label="04 Plan CTA">
      <div className="container">
        <div style={{ background: "#6FCFB2", border: "3px solid #2A1810", borderRadius: 32, boxShadow: "10px 10px 0 #2A1810", padding: "44px 36px", display: "grid", gridTemplateColumns: "1fr auto", gap: 24, alignItems: "center" }} className="pcta">
          <div>
            <h2 style={{ fontSize: "clamp(28px, 4vw, 42px)" }}>Want to see real results before you book?</h2>
            <p style={{ marginTop: 10, fontSize: 17, color: "#1a3a31" }}>Browse before-and-after smiles or hear it straight from other parents.</p>
          </div>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <a href="Smile-Gallery.html" className="btn btn-ink">Before & after →</a>
            <a href="Patient-Stories.html" className="btn" style={{ background: "#fff", color: "#2A1810", boxShadow: "0 4px 0 #2A1810" }}>Patient stories</a>
          </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 720px) {
          .pcta { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}

function PlanYourTreatmentPage({ onBookClick }) {
  return (
    <>
      <PlanHero onBookClick={onBookClick} />
      <TreatmentFinder onBookClick={onBookClick} />
      <CostCalculator />
      <DecideToolkit currentTool="finder" />
      <PlanCTA onBookClick={onBookClick} />
    </>
  );
}

Object.assign(window, { PlanYourTreatmentPage });
