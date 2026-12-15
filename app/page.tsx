import Link from "next/link";
import { allocate, memberShareAed, price, TIERS } from "@/lib/rules";
import { SEED_MEMBERS } from "@/lib/seed";

const aed = (n: number, dp = 0) => "AED " + n.toLocaleString("en", { minimumFractionDigits: dp, maximumFractionDigits: dp });

// Worked example, computed by the same rules the assistant uses.
const EX_QTY = 250;
const ex = price(EX_QTY, "signature");
const exSplit = allocate(EX_QTY, SEED_MEMBERS).map((a) => {
  const m = SEED_MEMBERS.find((x) => x.id === a.memberId)!;
  return { ...a, m, share: memberShareAed(a.boxes, ex) };
});
const lowest = [...SEED_MEMBERS].sort((a, b) => a.seasonEarningsAed - b.seasonEarningsAed)[0];

const STEPS = [
  { n: "1", t: "A company orders on WhatsApp", d: "Boxes, tier or budget, delivery date, city and company, asked one at a time, in Arabic or English." },
  { n: "2", t: "Instant quote from fixed rules", d: "Tier price, volume discount, 5% VAT and a 30% deposit. The AI never invents a price." },
  { n: "3", t: "Split across member families", d: "In proportion to each producer's stock. Leftover boxes go to whoever has earned least this season." },
  { n: "4", t: "Each producer replies 1 or 2", d: "Their share arrives on WhatsApp in Arabic and English. Accepts and declines show live on the dashboard." },
];

const PAGES = [
  { href: "/demo", icon: "▶", t: "Guided demo", d: "A full order in about a minute, step by step or on auto-play. Best for a first look.", primary: true },
  { href: "/chat", icon: "💬", t: "Buyer chat", d: "Order gift boxes yourself, the way a company buyer would on WhatsApp." },
  { href: "/phones", icon: "📱", t: "Producer phones", d: "The four member families' WhatsApp. Shares arrive here; tap 1 or 2." },
  { href: "/admin", icon: "📊", t: "Cooperative dashboard", d: "Orders, each family's share and accept/decline status. Password needed." },
  { href: "/test-log", icon: "📝", t: "Tester log", d: "Testers record time taken, rating, a quote and whether they'd use it." },
];

export default function Landing() {
  return (
    <div className="lp">
      <nav className="lp-nav">
        <Link href="/" className="lp-brand"><span className="lp-logo">🎁</span> Hadaya Liwa <span dir="rtl">هدايا ليوا</span></Link>
        <div className="lp-links">
          <a href="#how">How it works</a>
          <a href="#tiers">Gift boxes</a>
          <a href="#try">Try it</a>
          <Link href="/chat" className="lp-btn small">Order now</Link>
        </div>
      </nav>

      <header className="lp-hero">
        <div className="lp-hero-text">
          <p className="lp-kicker">Al Dhafra producers' gift cooperative</p>
          <h1>Corporate gifts, made together by Al Dhafra families.</h1>
          <p className="lp-ar" dir="rtl">هدايا الشركات، تصنعها معاً أسر منطقة الظفرة.</p>
          <p className="lp-lead">
            Date farmers, Sadu weavers, bakhoor and honey makers fill Ramadan, Eid and National Day orders as one cooperative.
            Companies order on WhatsApp. Every order becomes paid work for several families, long after the festival visitors have gone home.
          </p>
          <div className="lp-cta">
            <Link href="/demo" className="lp-btn">▶ Watch the 1-minute demo</Link>
            <Link href="/chat" className="lp-btn ghost">💬 Order in the chat</Link>
          </div>
          <p className="lp-note">Pilot: payments, VAT invoices and deposits are simulated. No money is collected.</p>
        </div>
        <div className="lp-hero-phone" aria-hidden="true">
          <div className="phone-frame lp-phone">
            <div className="wa-app">
              <div className="wa-header"><div className="wa-avatar">🎁</div><div className="wa-title"><b>Hadaya Liwa</b><small>Al Dhafra gift cooperative</small></div></div>
              <div className="wa-body">
                <div className="wa-day">Today</div>
                <div className="wa-bubble out first">We need 250 Signature gift boxes for National Day<span className="wa-meta">10:02 <span className="wa-tick">✓✓</span></span></div>
                <div className="wa-bubble in first">Happy to help. What date do you need them delivered by?<span className="wa-meta">10:02</span></div>
                <div className="wa-bubble out first">28 December, Abu Dhabi<span className="wa-meta">10:03 <span className="wa-tick">✓✓</span></span></div>
                <div className="wa-bubble in first">{`Quote for 250 Signature boxes:\n- ${ex.discountPct}% volume discount\n- Total ${aed(ex.totalAed, 2)} incl. VAT\n- 30% deposit ${aed(ex.depositAed, 2)}\nShall I confirm?`}<span className="wa-meta">10:03</span></div>
                <div className="wa-bubble out first">Yes, confirm<span className="wa-meta">10:04 <span className="wa-tick">✓✓</span></span></div>
                <div className="wa-bubble in first">{`Confirmed: HL-2412.\n${exSplit.length} Al Dhafra families have their share.`}<span className="wa-meta">10:04</span></div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <section className="lp-band">
        <div><b>3 gifting seasons</b><span>Ramadan, Eid and National Day, every year</span></div>
        <div><b>1 order, many families</b><span>Each order is shared across member producers</span></div>
        <div><b>WhatsApp-first</b><span>No app to install, Arabic and English</span></div>
      </section>

      <section className="lp-section" id="why">
        <h2>Why a cooperative?</h2>
        <div className="lp-two">
          <p>
            Festivals bring visitors to Al Dhafra for a few weeks. When they leave, most small producers lose their buyers.
            A single family can't fill an order of 250 boxes, but together they can, and companies need gifts for the same three seasons every year.
          </p>
          <p>
            Hadaya Liwa is the order desk for that cooperative. It quotes, takes the order and splits it fairly between members,
            so the income keeps coming after the visitors go home. <a href="https://github.com/riyashet-hds/al-dhafra-wasl/blob/main/docs/pivot.md">Why we pivoted from Wasl</a>.
          </p>
        </div>
      </section>

      <section className="lp-section" id="how">
        <h2>How it works</h2>
        <div className="lp-steps">
          {STEPS.map((s) => (
            <div key={s.n} className="lp-step"><span>{s.n}</span><b>{s.t}</b><p>{s.d}</p></div>
          ))}
        </div>
      </section>

      <section className="lp-section" id="tiers">
        <h2>Gift boxes</h2>
        <div className="lp-tiers">
          {Object.values(TIERS).map((t) => (
            <div key={t.id} className={`lp-tier ${t.id === "signature" ? "featured" : ""}`}>
              {t.id === "signature" && <em>Most ordered</em>}
              <h3>{t.nameEn} <span dir="rtl">{t.nameAr}</span></h3>
              <p className="lp-price">{aed(t.priceAed)}<small> / box</small></p>
              <p>{t.contentsEn}</p>
              <p dir="rtl" className="lp-ar-small">{t.contentsAr}</p>
            </div>
          ))}
        </div>
        <p className="lp-rules">5% off from 200 boxes · 8% off from 500 · 5% VAT · 30% deposit · delivery at least 7 days ahead</p>
      </section>

      <section className="lp-section" id="example">
        <h2>One order, four families</h2>
        <p className="lp-sub">
          {EX_QTY} Signature boxes: {aed(ex.subtotalAed)} − {ex.discountPct}% = {aed(ex.netAed)} + VAT {aed(ex.vatAed, 2)} = <b>{aed(ex.totalAed, 2)}</b>.
          Split in proportion to stock; the leftover boxes go to {lowest.nameEn}, the member with the lowest season earnings.
        </p>
        <div className="lp-split">
          {exSplit.map((a) => (
            <div key={a.memberId} className="lp-split-row">
              <div className="lp-split-name"><b>{a.m.nameEn}</b><small>{a.m.productEn}</small></div>
              <div className="lp-split-bar"><i style={{ width: `${(a.boxes / EX_QTY) * 100}%` }} /></div>
              <div className="lp-split-num"><b>{a.boxes} boxes</b><small>{aed(a.share, 2)}</small></div>
            </div>
          ))}
        </div>
      </section>

      <section className="lp-section" id="try">
        <h2>Try it</h2>
        <p className="lp-sub">Everything below is the live pilot with sample data. Open the guided demo first, then try the chat and the producer phones side by side.</p>
        <div className="lp-pages">
          {PAGES.map((p) => (
            <Link key={p.href} href={p.href} className={`lp-page ${p.primary ? "primary" : ""}`}>
              <span className="lp-page-icon">{p.icon}</span>
              <b>{p.t}</b>
              <p>{p.d}</p>
              <span className="lp-page-go">Open {p.href} →</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="lp-section" id="pilot">
        <h2>What's real in this pilot</h2>
        <div className="lp-two">
          <div className="lp-box ok">
            <b>Real</b>
            <ul>
              <li>AI ordering assistant in Arabic and English</li>
              <li>Pricing, discount, VAT, deposit and delivery-date rules</li>
              <li>Fair split of every order across member families</li>
              <li>Orders, shares and accept/decline, live on the dashboard</li>
            </ul>
          </div>
          <div className="lp-box sim">
            <b>Simulated</b>
            <ul>
              <li>Payments, VAT invoices and deposits: no money collected</li>
              <li>WhatsApp delivery: shown on on-screen producer phones</li>
              <li>The four producers, their stock and earnings: sample data</li>
              <li>Delivery and logistics</li>
            </ul>
          </div>
        </div>
      </section>

      <footer className="lp-footer">
        <div>
          <b>Hadaya Liwa · هدايا ليوا</b>
          <p>Tatweer Hackathon Edition 2 · Track 2: Community</p>
          <p>Team: Riya Deepak Shet, Jayanta Prashar, Himasri Allu, Seifeldin Abdellatif</p>
        </div>
        <div className="lp-footer-links">
          <Link href="/demo">Demo</Link><Link href="/chat">Chat</Link><Link href="/phones">Phones</Link>
          <Link href="/admin">Admin</Link><Link href="/test-log">Tester log</Link>
          <a href="https://github.com/riyashet-hds/al-dhafra-wasl">GitHub</a>
        </div>
      </footer>
    </div>
  );
}
