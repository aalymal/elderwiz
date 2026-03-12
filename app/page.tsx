import Link from "next/link"

// ── Icons ────────────────────────────────────────────────────────────────────
function IconSearch() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
    </svg>
  )
}
function IconArrowRight({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
    </svg>
  )
}
function IconCheck() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/>
    </svg>
  )
}
function IconInfo() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
    </svg>
  )
}
function IconClock() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
    </svg>
  )
}
function IconLogo() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
      <circle cx="12" cy="9" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>
    </svg>
  )
}

// ── Nav ───────────────────────────────────────────────────────────────────────
function Nav() {
  return (
    <nav style={{
      position: "sticky", top: 0, zIndex: 100,
      background: "rgba(255,255,255,.96)",
      backdropFilter: "blur(12px)",
      borderBottom: "1px solid var(--border)",
    }}>
      <div style={{
        maxWidth: 1200, margin: "0 auto", padding: "0 24px",
        display: "flex", alignItems: "center", height: 64, gap: 32,
      }}>
        {/* Logo */}
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: 9, textDecoration: "none", flexShrink: 0 }}>
          <div style={{
            width: 34, height: 34, background: "var(--teal)",
            borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", color: "white",
          }}>
            <IconLogo />
          </div>
          <span style={{
            fontFamily: "var(--font-display, Georgia, serif)",
            fontSize: "1.35rem", fontWeight: 700, color: "var(--navy)", letterSpacing: "-.01em",
          }}>
            Elder<span style={{ color: "var(--teal)" }}>Wiz</span>
          </span>
        </Link>

        {/* Links */}
        <div style={{ display: "flex", alignItems: "center", gap: 4, flex: 1 }} className="hidden md:flex">
          {[
            { href: "/topics", label: "Topics" },
            { href: "/guides", label: "Step-by-Step Guides" },
            { href: "/benefits", label: "Benefits" },
          ].map(({ href, label }) => (
            <Link key={href} href={href} style={{
              fontSize: ".875rem", fontWeight: 500, color: "var(--slate)",
              textDecoration: "none", padding: "6px 12px", borderRadius: 6,
            }}>
              {label}
            </Link>
          ))}
        </div>

        <Link href="/workflow/start" style={{
          marginLeft: "auto",
          background: "var(--navy)", color: "white",
          padding: "9px 20px", borderRadius: 8,
          fontFamily: "var(--font-body, sans-serif)",
          fontSize: ".875rem", fontWeight: 600,
          textDecoration: "none", whiteSpace: "nowrap",
        }}>
          Get Started →
        </Link>
      </div>
    </nav>
  )
}

// ── Hero ──────────────────────────────────────────────────────────────────────
function Hero() {
  const chips = [
    { label: "Apply for Medicaid", query: "apply for medicaid" },
    { label: "Enroll in Medicare", query: "enroll in medicare" },
    { label: "Find a nursing home", query: "find a nursing home" },
    { label: "Power of attorney", query: "set up power of attorney" },
    { label: "Home care options", query: "arrange home care" },
  ]

  return (
    <section style={{
      background: "linear-gradient(160deg, #0f2137 0%, #1a3554 55%, #1e4a5a 100%)",
      color: "white", padding: "80px 24px 72px", position: "relative", overflow: "hidden",
    }}>
      {/* glow */}
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none",
        background: "radial-gradient(ellipse 70% 60% at 70% 50%, rgba(0,137,123,.25) 0%, transparent 70%)",
      }} />

      <div style={{ maxWidth: 820, margin: "0 auto", position: "relative" }}>
        {/* badge */}
        <div style={{
          display: "inline-flex", alignItems: "center", gap: 6,
          background: "rgba(255,255,255,.12)", border: "1px solid rgba(255,255,255,.2)",
          borderRadius: 100, padding: "5px 14px",
          fontSize: ".78rem", fontWeight: 600, letterSpacing: ".06em", textTransform: "uppercase",
          color: "rgba(255,255,255,.85)", marginBottom: 24,
        }}>
          <span style={{ width: 6, height: 6, background: "#26a69a", borderRadius: "50%", flexShrink: 0, display: "inline-block" }} />
          Trusted elder care resource
        </div>

        <h1 style={{
          fontFamily: "var(--font-display, Georgia, serif)",
          fontSize: "clamp(2.1rem, 5vw, 3.4rem)", fontWeight: 700,
          lineHeight: 1.18, letterSpacing: "-.02em", marginBottom: 18,
        }}>
          Navigate elder care<br />
          <em style={{ fontStyle: "normal", color: "#80cbc4" }}>without the guesswork</em>
        </h1>

        <p style={{
          fontSize: "1.1rem", color: "rgba(255,255,255,.72)",
          maxWidth: 560, marginBottom: 40, lineHeight: 1.7,
        }}>
          Practical guides and step-by-step playbooks for adult children helping aging parents —
          cut through the complexity and know exactly what to do next.
        </p>

        {/* Search */}
        <div style={{ position: "relative", maxWidth: 600, marginBottom: 32 }}>
          <form action="/workflow/start" method="get">
            <div style={{ position: "relative" }}>
              <span style={{ position: "absolute", left: 17, top: "50%", transform: "translateY(-50%)", color: "#94a3b8", pointerEvents: "none" }}>
                <IconSearch />
              </span>
              <input
                name="query"
                placeholder='What do you need help with? e.g. "Apply for Medicaid"'
                style={{
                  width: "100%", padding: "18px 150px 18px 52px",
                  borderRadius: 12, border: "none", outline: "none",
                  fontFamily: "var(--font-body, sans-serif)", fontSize: "1rem",
                  color: "var(--text)", background: "white",
                  boxShadow: "0 8px 32px rgba(0,0,0,.24)",
                }}
              />
              <button type="submit" style={{
                position: "absolute", right: 6, top: "50%", transform: "translateY(-50%)",
                background: "var(--teal)", color: "white", border: "none",
                padding: "10px 22px", borderRadius: 8,
                fontFamily: "var(--font-body, sans-serif)", fontSize: ".9rem", fontWeight: 600,
                cursor: "pointer", display: "flex", alignItems: "center", gap: 7,
              }}>
                Start <IconArrowRight />
              </button>
            </div>
          </form>
        </div>

        {/* Chips */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center" }}>
          <span style={{ fontSize: ".8rem", color: "rgba(255,255,255,.55)", marginRight: 4 }}>Try:</span>
          {chips.map((c) => (
            <Link key={c.query} href={`/workflow/start?query=${encodeURIComponent(c.query)}`} style={{
              background: "rgba(255,255,255,.1)", border: "1px solid rgba(255,255,255,.18)",
              color: "rgba(255,255,255,.88)", borderRadius: 100, padding: "5px 14px",
              fontSize: ".82rem", fontWeight: 500, textDecoration: "none",
            }}>
              {c.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Intent Split ──────────────────────────────────────────────────────────────
function IntentSection() {
  return (
    <section style={{ background: "var(--slate-light)", padding: "64px 24px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <p style={{ fontSize: ".75rem", fontWeight: 700, letterSpacing: ".1em", textTransform: "uppercase", color: "var(--teal)", marginBottom: 12 }}>
          Choose your path
        </p>
        <h2 style={{ fontFamily: "var(--font-display, Georgia, serif)", fontSize: "clamp(1.6rem, 3vw, 2.2rem)", fontWeight: 700, color: "var(--navy)", marginBottom: 8, letterSpacing: "-.01em" }}>
          What do you need right now?
        </h2>
        <p style={{ fontSize: "1rem", color: "var(--text-soft)", marginBottom: 40, maxWidth: 560 }}>
          Whether you want to understand your options or dive straight into getting things done — we&apos;ve got you covered.
        </p>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }} className="intent-grid">
          <Link href="/guides" style={{
            background: "white", border: "1px solid var(--border)", borderTop: "4px solid var(--teal)",
            borderRadius: 14, padding: 32, textDecoration: "none", color: "inherit",
            display: "flex", flexDirection: "column", gap: 12,
          }}>
            <div style={{ width: 48, height: 48, borderRadius: 12, background: "var(--teal-pale)", color: "var(--teal)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 4 }}>
              <IconCheck />
            </div>
            <h3 style={{ fontSize: "1.2rem", fontWeight: 700, color: "var(--navy)" }}>I need to get something done</h3>
            <p style={{ fontSize: ".9rem", color: "var(--text-soft)", lineHeight: 1.65 }}>
              Step-by-step action guides that walk you through exactly what to do, in order — from gathering documents to submitting applications.
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: ".85rem", fontWeight: 600, color: "var(--teal)", marginTop: "auto" }}>
              Browse step-by-step guides <IconArrowRight />
            </div>
          </Link>

          <Link href="/topics" style={{
            background: "white", border: "1px solid var(--border)", borderTop: "4px solid var(--navy)",
            borderRadius: 14, padding: 32, textDecoration: "none", color: "inherit",
            display: "flex", flexDirection: "column", gap: 12,
          }}>
            <div style={{ width: 48, height: 48, borderRadius: 12, background: "#e8eef4", color: "var(--navy)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 4 }}>
              <IconInfo />
            </div>
            <h3 style={{ fontSize: "1.2rem", fontWeight: 700, color: "var(--navy)" }}>I want to understand my options</h3>
            <p style={{ fontSize: ".9rem", color: "var(--text-soft)", lineHeight: 1.65 }}>
              In-depth articles that break down complex topics — Medicare, Medicaid, care facilities, legal planning — in plain, jargon-free language.
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: ".85rem", fontWeight: 600, color: "var(--navy)", marginTop: "auto" }}>
              Explore topics <IconArrowRight />
            </div>
          </Link>
        </div>
      </div>
    </section>
  )
}

// ── Topics ────────────────────────────────────────────────────────────────────
const topics = [
  { color: "#0369a1", bg: "#dbeafe", label: "Healthcare", title: "Medicare & Medicaid", sub: "Coverage, eligibility, enrollment", count: 12 },
  { color: "#7c3aed", bg: "#f3e8ff", label: "Legal", title: "Legal Planning", sub: "POA, guardianship, wills, trusts", count: 8 },
  { color: "#b45309", bg: "#fef3c7", label: "Housing", title: "Housing & Care Facilities", sub: "In-home, assisted living, nursing homes", count: 10 },
  { color: "#047857", bg: "#d1fae5", label: "Financial", title: "Benefits & Financial Aid", sub: "SSI, SNAP, Veterans benefits", count: 9 },
  { color: "#dc2626", bg: "#fee2e2", label: "Caregiving", title: "Caregiver Support", sub: "Burnout, respite, paid caregiver options", count: 7 },
  { color: "#0891b2", bg: "#cffafe", label: "Safety", title: "Safety & Daily Living", sub: "Fall prevention, home modifications, tech", count: 6 },
]

function TopicsSection() {
  return (
    <section style={{ padding: "72px 24px", background: "white" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <p style={{ fontSize: ".75rem", fontWeight: 700, letterSpacing: ".1em", textTransform: "uppercase", color: "var(--teal)", marginBottom: 12 }}>Browse topics</p>
        <h2 style={{ fontFamily: "var(--font-display, Georgia, serif)", fontSize: "clamp(1.6rem, 3vw, 2.2rem)", fontWeight: 700, color: "var(--navy)", marginBottom: 8 }}>
          Every aspect of elder care, organized
        </h2>
        <p style={{ fontSize: "1rem", color: "var(--text-soft)", marginBottom: 40, maxWidth: 560 }}>
          From insurance to housing, legal planning to daily care — find exactly what you need.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 16 }}>
          {topics.map((t) => (
            <Link key={t.title} href={`/topics/${t.label.toLowerCase()}`} style={{
              background: "white", border: "1.5px solid var(--border)", borderRadius: 12,
              padding: "24px 20px", textDecoration: "none", color: "inherit",
              display: "flex", flexDirection: "column", gap: 10,
            }}>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "8px 12px", background: "var(--slate-light)", borderRadius: 8, width: "fit-content" }}>
                <span style={{ fontSize: ".78rem", fontWeight: 600, color: t.color }}>{t.label}</span>
              </div>
              <h4 style={{ fontSize: ".95rem", fontWeight: 700, color: "var(--navy)", lineHeight: 1.3 }}>{t.title}</h4>
              <span style={{ fontSize: ".8rem", color: "var(--text-soft)" }}>{t.sub}</span>
              <div style={{ fontSize: ".75rem", fontWeight: 600, color: t.color, background: t.bg, padding: "2px 8px", borderRadius: 100, width: "fit-content", marginTop: "auto" }}>
                {t.count} articles
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Guide Cards ───────────────────────────────────────────────────────────────
const guides = [
  { type: "guide", title: "How to Enroll a Parent in Medicare", desc: "A complete walkthrough from checking eligibility to receiving the Medicare card — including enrollment windows and common pitfalls.", steps: "8 steps", time: "~15 min", href: "/guides/medicare-enrollment" },
  { type: "article", title: "Understanding Medicare Options: Parts A, B, C & D Explained", desc: "Plain-language breakdown of every Medicare plan type — what each covers, what it costs, and how to choose the right combination.", steps: "10 min read", time: null, href: "/topics/medicare-options" },
  { type: "guide", title: "Applying for Medicaid Long-Term Care", desc: "Covers eligibility, asset spend-down rules, required documents, and how to submit the application — with state-specific notes.", steps: "11 steps", time: "~20 min", href: "/guides/medicaid-application" },
  { type: "article", title: "Assisted Living vs. Nursing Home: What's the Difference?", desc: "Side-by-side comparison of care levels, costs, and what to look for when evaluating facilities for a parent.", steps: "8 min read", time: null, href: "/topics/housing" },
  { type: "guide", title: "Setting Up Power of Attorney for a Parent", desc: "When to act, which type of POA you need, how to find an elder law attorney, and what happens if your parent resists.", steps: "6 steps", time: "~12 min", href: "/guides/power-of-attorney" },
  { type: "article", title: "VA Aid & Attendance: Who Qualifies & How to Apply", desc: "One of the most underused veteran benefits — eligibility criteria, benefit amounts, and a step-by-step application overview.", steps: "12 min read", time: null, href: "/topics/veterans-benefits" },
]

function GuidesSection() {
  return (
    <section style={{ padding: "72px 24px", background: "var(--slate-light)" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <p style={{ fontSize: ".75rem", fontWeight: 700, letterSpacing: ".1em", textTransform: "uppercase", color: "var(--teal)", marginBottom: 12 }}>Featured content</p>
        <h2 style={{ fontFamily: "var(--font-display, Georgia, serif)", fontSize: "clamp(1.6rem, 3vw, 2.2rem)", fontWeight: 700, color: "var(--navy)", marginBottom: 8 }}>
          Most-used guides
        </h2>
        <p style={{ fontSize: "1rem", color: "var(--text-soft)", marginBottom: 40, maxWidth: 560 }}>
          The resources adult children reach for most when caring for an aging parent.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 20 }}>
          {guides.map((g) => (
            <Link key={g.title} href={g.href} style={{
              background: "white", borderRadius: 14, overflow: "hidden",
              boxShadow: "var(--shadow-sm)", border: "1px solid var(--border)",
              display: "flex", flexDirection: "column", textDecoration: "none", color: "inherit",
            }}>
              <div style={{ padding: 24, flex: 1 }}>
                <span style={{
                  display: "inline-flex", alignItems: "center", gap: 5,
                  fontSize: ".73rem", fontWeight: 700, letterSpacing: ".07em", textTransform: "uppercase",
                  borderRadius: 6, padding: "3px 9px", marginBottom: 12,
                  background: g.type === "guide" ? "#dcfce7" : "#dbeafe",
                  color: g.type === "guide" ? "#166534" : "#1d4ed8",
                }}>
                  {g.type === "guide" ? "Step-by-step" : "Article"}
                </span>
                <h3 style={{ fontSize: "1.05rem", fontWeight: 700, color: "var(--navy)", lineHeight: 1.35, marginBottom: 8 }}>{g.title}</h3>
                <p style={{ fontSize: ".86rem", color: "var(--text-soft)", lineHeight: 1.6 }}>{g.desc}</p>
              </div>
              <div style={{ padding: "14px 24px", borderTop: "1px solid var(--border)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <span style={{ fontSize: ".78rem", color: "var(--text-soft)", display: "flex", alignItems: "center", gap: 4 }}>
                    <IconClock /> {g.steps}
                  </span>
                  {g.time && <span style={{ fontSize: ".78rem", color: "var(--text-soft)" }}>{g.time}</span>}
                </div>
                <span style={{ fontSize: ".82rem", fontWeight: 600, color: "var(--teal)", display: "flex", alignItems: "center", gap: 4 }}>
                  Read {g.type === "guide" ? "guide" : "article"} <IconArrowRight />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Trust ─────────────────────────────────────────────────────────────────────
function TrustSection() {
  const stats = [
    { num: "54M", title: "Americans providing elder care", body: "Most do it for the first time, with little guidance, while managing full-time jobs and families." },
    { num: "2 types", title: "Content for every need", body: "Every topic has both a plain-language article (to understand) and an action guide (to do) — so you always know what to read." },
    { num: "Free", title: "Always free to use", body: "No paywalls, no upsells. ElderWiz exists to make this process easier for families navigating it for the first time." },
  ]
  return (
    <section style={{ padding: "72px 24px", background: "var(--navy)", color: "white" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <p style={{ fontSize: ".75rem", fontWeight: 700, letterSpacing: ".1em", textTransform: "uppercase", color: "var(--teal-light)", marginBottom: 12 }}>Why ElderWiz</p>
        <h2 style={{ fontFamily: "var(--font-display, Georgia, serif)", fontSize: "clamp(1.6rem, 3vw, 2.2rem)", fontWeight: 700, color: "white", marginBottom: 48 }}>
          Built for the moment you need it most
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 40 }} className="trust-grid">
          {stats.map((s) => (
            <div key={s.num} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <div style={{ fontFamily: "var(--font-display, Georgia, serif)", fontSize: "2.8rem", fontWeight: 700, color: "var(--teal-light)", letterSpacing: "-.03em" }}>{s.num}</div>
              <h4 style={{ fontSize: "1rem", fontWeight: 700, color: "white" }}>{s.title}</h4>
              <p style={{ fontSize: ".88rem", color: "rgba(255,255,255,.6)", lineHeight: 1.65 }}>{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── CTA ───────────────────────────────────────────────────────────────────────
function CTASection() {
  return (
    <section style={{ padding: "72px 24px", background: "white", textAlign: "center" }}>
      <div style={{
        maxWidth: 680, margin: "0 auto",
        background: "linear-gradient(135deg, var(--teal-pale) 0%, #f0fdfa 100%)",
        border: "1.5px solid #b2dfdb", borderRadius: 20, padding: "56px 40px",
      }}>
        <h2 style={{ fontFamily: "var(--font-display, Georgia, serif)", fontSize: "1.9rem", fontWeight: 700, color: "var(--navy)", marginBottom: 12 }}>
          Not sure where to start?
        </h2>
        <p style={{ fontSize: ".95rem", color: "var(--text-soft)", marginBottom: 28, lineHeight: 1.7 }}>
          Tell us what you&apos;re trying to accomplish and we&apos;ll build you a personalized
          step-by-step plan — tailored to your state and situation.
        </p>
        <Link href="/workflow/start" style={{
          display: "inline-flex", alignItems: "center", gap: 8,
          background: "var(--teal)", color: "white", border: "none",
          padding: "14px 32px", borderRadius: 10,
          fontFamily: "var(--font-body, sans-serif)", fontSize: ".95rem", fontWeight: 700,
          textDecoration: "none",
        }}>
          Build my action plan <IconArrowRight size={15} />
        </Link>
      </div>
    </section>
  )
}

// ── Footer ────────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer style={{ background: "var(--navy)", color: "rgba(255,255,255,.6)", padding: "48px 24px 32px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 32, flexWrap: "wrap", marginBottom: 40 }}>
          <div>
            <Link href="/" style={{ display: "flex", alignItems: "center", gap: 9, textDecoration: "none" }}>
              <div style={{ width: 34, height: 34, background: "var(--teal)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", color: "white" }}>
                <IconLogo />
              </div>
              <span style={{ fontFamily: "var(--font-display, Georgia, serif)", fontSize: "1.35rem", fontWeight: 700, color: "white" }}>
                Elder<span style={{ color: "var(--teal-light)" }}>Wiz</span>
              </span>
            </Link>
            <p style={{ fontSize: ".83rem", color: "rgba(255,255,255,.5)", maxWidth: 280, marginTop: 10, lineHeight: 1.65 }}>
              Plain-language elder care guidance for adult children helping aging parents navigate a complex system.
            </p>
          </div>
          <div style={{ display: "flex", gap: 48, flexWrap: "wrap" }}>
            {[
              { heading: "Topics", links: ["Medicare & Medicaid", "Legal Planning", "Housing & Care", "Financial Benefits", "Caregiver Support"] },
              { heading: "Guides", links: ["Medicare Enrollment", "Medicaid Application", "Power of Attorney", "Nursing Home Search", "Social Security"] },
              { heading: "Site", links: ["About", "Contact", "Privacy Policy", "Terms of Use"] },
            ].map((col) => (
              <div key={col.heading}>
                <h5 style={{ fontSize: ".78rem", fontWeight: 700, letterSpacing: ".08em", textTransform: "uppercase", color: "rgba(255,255,255,.7)", marginBottom: 14 }}>{col.heading}</h5>
                {col.links.map((l) => (
                  <Link key={l} href="#" style={{ display: "block", fontSize: ".83rem", color: "rgba(255,255,255,.45)", textDecoration: "none", marginBottom: 8 }}>{l}</Link>
                ))}
              </div>
            ))}
          </div>
        </div>
        <div style={{ borderTop: "1px solid rgba(255,255,255,.1)", paddingTop: 24, display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
          <p style={{ fontSize: ".78rem" }}>© {new Date().getFullYear()} ElderWiz. All rights reserved.</p>
          <p style={{ fontSize: ".72rem", color: "rgba(255,255,255,.3)", maxWidth: 600, lineHeight: 1.6 }}>
            ElderWiz provides general information only and is not a substitute for professional legal, financial, or medical advice. Always consult a qualified professional for your specific situation.
          </p>
        </div>
      </div>
    </footer>
  )
}

// ── Page ──────────────────────────────────────────────────────────────────────
export default function Home() {
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Nav />
      <main style={{ flex: 1 }}>
        <Hero />
        <IntentSection />
        <TopicsSection />
        <GuidesSection />
        <TrustSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  )
}
