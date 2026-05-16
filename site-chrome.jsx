/* global React */
const { useState, useEffect, useRef } = React;

// ============================================================
// MASCOT — Molar Bear, various poses (reusable SVG)
// ============================================================

function BearMascot({ pose = "wave", size = 200 }) {
  // Base bear face — variations through "pose"
  const base = (
    <>
      {/* Ears */}
      <circle cx="55" cy="55" r="28" fill="#A0522D" />
      <circle cx="165" cy="55" r="28" fill="#A0522D" />
      <circle cx="55" cy="55" r="14" fill="#F4845F" />
      <circle cx="165" cy="55" r="14" fill="#F4845F" />
      {/* Head */}
      <circle cx="110" cy="115" r="75" fill="#A0522D" />
      {/* Snout */}
      <ellipse cx="110" cy="140" rx="40" ry="32" fill="#F4D8B8" />
      {/* Cheek blush */}
      <circle cx="70" cy="135" r="10" fill="#F4845F" opacity="0.4" />
      <circle cx="150" cy="135" r="10" fill="#F4845F" opacity="0.4" />
    </>
  );

  return (
    <svg width={size} height={size} viewBox="0 0 220 220" style={{ display: "block" }}>
      {base}
      {pose === "wave" && (
        <>
          {/* Eyes happy */}
          <path d="M 78 105 Q 85 98 92 105" stroke="#2A1810" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <path d="M 128 105 Q 135 98 142 105" stroke="#2A1810" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <ellipse cx="110" cy="130" rx="8" ry="6" fill="#2A1810" />
          <path d="M 90 150 Q 110 168 130 150" stroke="#2A1810" strokeWidth="3" fill="none" strokeLinecap="round" />
          <rect x="105" y="152" width="10" height="13" rx="2" fill="#fff" stroke="#2A1810" strokeWidth="2" />
          {/* Waving paw */}
          <circle cx="185" cy="100" r="20" fill="#A0522D" />
          <circle cx="185" cy="100" r="10" fill="#F4D8B8" />
        </>
      )}
      {pose === "peek" && (
        <>
          <circle cx="85" cy="105" r="7" fill="#2A1810" />
          <circle cx="135" cy="105" r="7" fill="#2A1810" />
          <circle cx="87" cy="103" r="2" fill="#fff" />
          <circle cx="137" cy="103" r="2" fill="#fff" />
          <ellipse cx="110" cy="130" rx="8" ry="6" fill="#2A1810" />
          <path d="M 92 152 Q 110 162 128 152" stroke="#2A1810" strokeWidth="3" fill="none" strokeLinecap="round" />
          <rect x="105" y="153" width="10" height="11" rx="2" fill="#fff" stroke="#2A1810" strokeWidth="2" />
        </>
      )}
      {pose === "tooth" && (
        <>
          <path d="M 78 105 Q 85 98 92 105" stroke="#2A1810" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <path d="M 128 105 Q 135 98 142 105" stroke="#2A1810" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <ellipse cx="110" cy="130" rx="8" ry="6" fill="#2A1810" />
          <path d="M 80 148 Q 110 175 140 148" stroke="#2A1810" strokeWidth="3" fill="none" strokeLinecap="round" />
          <rect x="98" y="148" width="11" height="16" rx="2" fill="#fff" stroke="#2A1810" strokeWidth="2" />
          <rect x="112" y="148" width="11" height="16" rx="2" fill="#fff" stroke="#2A1810" strokeWidth="2" />
        </>
      )}
    </svg>
  );
}

// ============================================================
// LOGO LOCKUP — small version for header
// ============================================================

function Logo({ size = "md", onClick }) {
  const sizes = {
    sm: { mark: 36, fs: 20 },
    md: { mark: 48, fs: 26 },
    lg: { mark: 64, fs: 36 },
  }[size];

  return (
    <a href="Home.html" onClick={onClick} style={{ display: "inline-flex", alignItems: "center", gap: 12, cursor: "pointer" }}>
      <svg width={sizes.mark} height={sizes.mark} viewBox="0 0 220 220">
        <circle cx="55" cy="55" r="28" fill="#A0522D" />
        <circle cx="165" cy="55" r="28" fill="#A0522D" />
        <circle cx="55" cy="55" r="14" fill="#F4845F" />
        <circle cx="165" cy="55" r="14" fill="#F4845F" />
        <circle cx="110" cy="115" r="75" fill="#A0522D" />
        <ellipse cx="110" cy="140" rx="40" ry="32" fill="#F4D8B8" />
        <circle cx="85" cy="105" r="7" fill="#2A1810" />
        <circle cx="135" cy="105" r="7" fill="#2A1810" />
        <ellipse cx="110" cy="130" rx="8" ry="6" fill="#2A1810" />
        <path d="M 90 150 Q 110 168 130 150" stroke="#2A1810" strokeWidth="3" fill="none" strokeLinecap="round" />
        <rect x="105" y="152" width="10" height="13" rx="2" fill="#fff" stroke="#2A1810" strokeWidth="2" />
      </svg>
      <div style={{ display: "flex", flexDirection: "column", lineHeight: 0.95, whiteSpace: "nowrap" }}>
        <div style={{ fontFamily: "'Fredoka', sans-serif", fontWeight: 700, fontSize: sizes.fs, letterSpacing: -0.5, color: "#2A1810" }}>Molar Bear</div>
        <div style={{ fontSize: 9, letterSpacing: 2.5, textTransform: "uppercase", color: "#7a3e22", marginTop: 2, fontWeight: 700 }}>Pediatric Dental</div>
      </div>
    </a>
  );
}

// ============================================================
// HEADER — sticky, with mobile menu + Book CTA
// ============================================================

function SiteHeader({ onBookClick, currentPage = "home" }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navItems = [
    { id: "home", label: "Home", href: "Home.html" },
    { id: "services", label: "Services", href: "Services.html" },
    { id: "about", label: "About", href: "About.html" },
    { id: "insurance", label: "Insurance", href: "Insurance.html" },
    { id: "reviews", label: "Reviews", href: "Reviews.html" },
    { id: "blog", label: "Blog", href: "Blog.html" },
    { id: "contact", label: "Book / Contact", href: "Contact.html" },
  ];

  return (
    <>
      {/* Top utility bar */}
      <div style={{ background: "#2A1810", color: "#FFF6E8", fontSize: 13, padding: "8px 0" }}>
        <div className="container" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
          <div style={{ display: "flex", gap: 20, alignItems: "center", opacity: 0.85, flexWrap: "wrap" }}>
            <span>📅 Open Mon-Fri 8am-6pm · Sat 9am-2pm</span>
            <span style={{ opacity: 0.5 }}>·</span>
            <span>🛡️ HIPAA-compliant</span>
          </div>
          <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
            <a href="tel:5551234386" style={{ fontFamily: "var(--font-display)", fontWeight: 600, whiteSpace: "nowrap" }}>📞 (555) 123-CHEW</a>
            <span style={{ opacity: 0.5 }}>·</span>
            <a href="Home.html#contact">Get directions →</a>
          </div>
        </div>
      </div>

      <header style={{
        position: "sticky", top: 0, zIndex: 50,
        background: scrolled ? "rgba(255,246,232,0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(42,24,16,0.08)" : "1px solid transparent",
        transition: "background 0.2s, border-color 0.2s",
      }}>
        <div className="container" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 28px" }}>
          <Logo size="md" />

          <nav className="desktop-nav" style={{ display: "flex", gap: 4, alignItems: "center" }}>
            {navItems.map((item) => (
              <a key={item.id} href={item.href} style={{
                padding: "10px 14px",
                borderRadius: 999,
                fontWeight: 600,
                fontSize: 15,
                color: currentPage === item.id ? "#F4845F" : "#2A1810",
                transition: "background 0.15s",
              }} onMouseOver={(e) => { e.currentTarget.style.background = "rgba(42,24,16,0.05)"; }} onMouseOut={(e) => { e.currentTarget.style.background = "transparent"; }}>
                {item.label}
              </a>
            ))}
          </nav>

          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <button className="btn btn-coral" onClick={onBookClick}>Book a visit →</button>
            <button
              className="mobile-toggle"
              onClick={() => setMobileOpen(!mobileOpen)}
              style={{
                display: "none",
                background: "transparent",
                border: "2px solid #2A1810",
                width: 42, height: 42,
                borderRadius: 999,
                padding: 0,
              }}
              aria-label="Menu"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" style={{ margin: "auto" }}>
                <line x1="3" y1="6" x2="17" y2="6" stroke="#2A1810" strokeWidth="2.5" strokeLinecap="round" />
                <line x1="3" y1="10" x2="17" y2="10" stroke="#2A1810" strokeWidth="2.5" strokeLinecap="round" />
                <line x1="3" y1="14" x2="17" y2="14" stroke="#2A1810" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile drawer */}
        {mobileOpen && (
          <div style={{ background: "#FFF6E8", borderTop: "1px solid rgba(42,24,16,0.1)", padding: "12px 0" }}>
            <div className="container" style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              {navItems.map((item) => (
                <a key={item.id} href={item.href} onClick={() => setMobileOpen(false)} style={{ padding: "12px 16px", fontWeight: 600, borderRadius: 12 }}>
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </header>

      <style>{`
        @media (max-width: 1024px) {
          .desktop-nav { display: none !important; }
          .mobile-toggle { display: grid !important; }
        }
      `}</style>
    </>
  );
}

// ============================================================
// FOOTER
// ============================================================

function SiteFooter({ onBookClick }) {
  return (
    <footer style={{ background: "#2A1810", color: "#FFF6E8", padding: "80px 0 32px", marginTop: 80 }}>
      <div className="container">
        {/* Big CTA */}
        <div style={{
          background: "#A0522D",
          borderRadius: 32,
          padding: "56px 48px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 32,
          flexWrap: "wrap",
          marginBottom: 80,
          position: "relative",
          overflow: "hidden",
        }}>
          <div style={{ position: "absolute", right: -40, top: -20, opacity: 0.25 }}>
            <BearMascot pose="wave" size={280} />
          </div>
          <div style={{ position: "relative", maxWidth: 600 }}>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: 12, letterSpacing: 1.6, textTransform: "uppercase", opacity: 0.75 }}>Ready when you are</div>
            <h2 style={{ fontSize: 48, marginTop: 12, fontFamily: "'Fredoka', sans-serif", fontWeight: 600 }}>Let's get that first checkup on the calendar.</h2>
            <p style={{ marginTop: 16, opacity: 0.85, fontSize: 17 }}>Most appointments available this week. Insurance pre-verified before you arrive.</p>
            <div style={{ marginTop: 28, display: "flex", gap: 12, flexWrap: "wrap" }}>
              <button className="btn btn-coral" onClick={onBookClick}>Book a visit →</button>
              <a href="tel:5551234386" className="btn btn-ghost" style={{ color: "#FFF6E8", borderColor: "#FFF6E8" }}>📞 Call (555) 123-CHEW</a>
            </div>
          </div>
        </div>

        {/* Columns */}
        <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr 1fr 1fr", gap: 40, paddingBottom: 48, borderBottom: "1px solid rgba(255,246,232,0.15)" }} className="footer-grid">
          <div>
            <Logo size="md" />
            <p style={{ marginTop: 20, opacity: 0.75, fontSize: 15, maxWidth: 320 }}>
              Pediatric dentistry for brave little patients. 3 locations across the metro — same gentle care at each one.
            </p>
            <div style={{ marginTop: 24, display: "flex", gap: 8 }}>
              {["IG", "FB", "TT", "YT"].map((s) => (
                <div key={s} style={{ width: 38, height: 38, borderRadius: 999, background: "rgba(255,246,232,0.1)", display: "grid", placeItems: "center", fontWeight: 700, fontSize: 13 }}>{s}</div>
              ))}
            </div>
          </div>

          <div>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 16, marginBottom: 16 }}>Care</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10, fontSize: 15, opacity: 0.8 }}>
              <a href="Services.html">All services</a>
              <a href="Services.html#service-first">First visit</a>
              <a href="Services.html#service-clean">Cleanings & sealants</a>
              <a href="Services.html#service-sed">Sedation dentistry</a>
              <a href="Services.html#service-emerg">Emergency care</a>
              <a href="Services.html#service-ortho">Orthodontic referrals</a>
            </div>
          </div>

          <div>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 16, marginBottom: 16 }}>For parents</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10, fontSize: 15, opacity: 0.8 }}>
              <a href="Insurance.html">Check insurance</a>
              <a href="Blog.html">Patient resources</a>
              <a href="Reviews.html">Reviews</a>
              <a href="Contact.html">Contact us</a>
              <a href="About.html">About Molar Bear</a>
              <a href="Contact.html">Refer a friend</a>
            </div>
          </div>

          <div>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 16, marginBottom: 16 }}>Visit us</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 14, fontSize: 15, opacity: 0.8 }}>
              <div>
                <div style={{ fontWeight: 700, color: "#FFF6E8", opacity: 1 }}>Downtown Den</div>
                <div>148 Maple Row · Suite 200</div>
              </div>
              <div>
                <div style={{ fontWeight: 700, color: "#FFF6E8", opacity: 1 }}>Westside Cave</div>
                <div>3201 Birch Ave</div>
              </div>
              <div>
                <div style={{ fontWeight: 700, color: "#FFF6E8", opacity: 1 }}>Northside Lodge</div>
                <div>8 Pinecone Plaza</div>
              </div>
            </div>
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 32, fontSize: 13, opacity: 0.55, flexWrap: "wrap", gap: 12 }}>
          <div>© 2026 Molar Bear Pediatric Dental, P.C. · HIPAA compliant · ADA accessible</div>
          <div style={{ display: "flex", gap: 20 }}>
            <a href="Privacy.html">Privacy</a>
            <a href="Terms.html">Terms</a>
            <a href="Notice-of-Privacy.html">Notice of Privacy Practices</a>
            <a href="Accessibility.html">Accessibility</a>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .footer-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 600px) {
          .footer-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </footer>
  );
}

// ============================================================
// Export to window
// ============================================================
Object.assign(window, { BearMascot, Logo, SiteHeader, SiteFooter });
