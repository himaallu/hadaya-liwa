import Link from "next/link";
import Hadi from "./Hadi";
import Reveal from "./Reveal";
import "./landing.css";
import { allocate, memberShareAed, price, TIERS } from "@/lib/rules";
import { SEED_MEMBERS } from "@/lib/seed";

const aed = (n: number, dp = 0) => n.toLocaleString("en", { minimumFractionDigits: dp, maximumFractionDigits: dp });

// Worked example, computed by the same rules the assistant uses.
const EX_QTY = 250;
const ex = price(EX_QTY, "signature");
const exSplit = allocate(EX_QTY, SEED_MEMBERS).map((a) => {
  const m = SEED_MEMBERS.find((x) => x.id === a.memberId)!;
  return { ...a, m, share: memberShareAed(a.boxes, ex) };
});
const lowest = [...SEED_MEMBERS].sort((a, b) => a.seasonEarningsAed - b.seasonEarningsAed)[0];

const STEPS = [
  { t: "A company messages Hadi", d: "On WhatsApp, in Arabic or English. Hadi asks for one detail at a time: boxes, tier or budget, date, city and company." },
  { t: "Hadi quotes from fixed rules", d: "Tier price, volume discount, 5% VAT and a 30% deposit. Every number comes from the rules, never from guesswork." },
  { t: "The order is shared out", d: "Boxes are split by each family's stock. Leftovers go to whoever has earned least this season." },
  { t: "Each family replies 1 or 2", d: "Their share arrives on WhatsApp. Accepts and declines appear on the cooperative's dashboard as they happen." },
];

const PAGES = [
  { href: "/demo", t: "Guided demo", d: "A full order in about a minute, on auto-play." },
  { href: "/chat", t: "Order from Hadi", d: "Be the company buyer and place an order yourself." },
  { href: "/phones", t: "Producer phones", d: "The four families' WhatsApp. Shares land here; tap 1 or 2." },
  { href: "/admin", t: "Cooperative dashboard", d: "Orders, shares and replies, live. Password needed." },
  { href: "/test-log", t: "Tester log", d: "Time taken, rating, a quote, and would they use it." },
];

function Tag({ children }: { children: React.ReactNode }) {
  return <span className="tag">{children}</span>;
}

export default function Landing() {
  return (
    <div className="lx">
      <nav className="lx-nav">
        <Link href="/" className="lx-nav-brand">
          <span className="lx-nav-avatar"><Hadi variant="head" /></span>
          Hadaya Liwa
        </Link>
        <a href="#how">How it works</a>
        <a href="#boxes">Boxes</a>
        <a href="#try">Try it</a>
        <Link href="/chat" className="lx-pill">Order now</Link>
      </nav>

      {/* Hero */}
      <header className="lx-hero">
        <span className="orb orb-a" /><span className="orb orb-b" />
        <Reveal><Tag>Al Dhafra gift cooperative</Tag></Reveal>
        <Reveal delay={80}>
          <h1 className="display"><span className="fade">Gifts made by</span> the families of Al Dhafra</h1>
        </Reveal>
        <Reveal delay={160}><p className="lx-ar" dir="rtl" lang="ar">هدايا الشركات، تصنعها معاً أسر الظفرة</p></Reveal>
        <Reveal delay={220}>
          <div className="lx-cta">
            <Link href="/demo" className="lx-pill lg">Watch the 1-minute demo</Link>
            <Link href="/chat" className="lx-link">Order from Hadi →</Link>
          </div>
        </Reveal>
        <Reveal delay={300} className="lx-hero-stage">
          <div className="lx-bubble">
            <b>Marhaba, I&apos;m Hadi.</b>
            <span>Tell me how many gift boxes your company needs. I&apos;ll price them and share the work between Al Dhafra families.</span>
            <span dir="rtl" lang="ar" className="lx-bubble-ar">مرحباً، أنا هادي. أخبروني كم علبة هدايا تحتاجون.</span>
          </div>
          <Hadi className="lx-hadi" />
        </Reveal>
      </header>

      {/* Statement */}
      <section className="lx-statement">
        <Reveal>
          <p className="display-md">
            <span className="fade">Festival visitors leave after a few weeks.</span> Companies give gifts every Ramadan, Eid and National Day. <span className="fade">Hadaya Liwa turns those orders into steady work for Al Dhafra&apos;s producers.</span>
          </p>
        </Reveal>
      </section>

      {/* How it works */}
      <section className="lx-section" id="how">
        <Reveal className="lx-head"><Tag>How it works</Tag><h2 className="display-sm"><span className="fade">From one message</span> to four families</h2></Reveal>
        <div className="lx-how">
          <ol className="lx-steps">
            {STEPS.map((s, i) => (
              <Reveal as="li" key={s.t} delay={i * 90}>
                <span className="num">0{i + 1}</span>
                <div><b>{s.t}</b><p>{s.d}</p></div>
              </Reveal>
            ))}
          </ol>
          <Reveal className="lx-how-visual" delay={120}>
            <div className="lx-mini-chat">
              <div className="m out">We need 250 Signature boxes for National Day</div>
              <div className="m in">Lovely. What date should they arrive?</div>
              <div className="m out">28 December, Abu Dhabi</div>
              <div className="m in">{`Total AED ${aed(ex.totalAed, 2)} with ${ex.discountPct}% off and VAT. Shall I confirm?`}</div>
            </div>
            <div className="lx-mini-hadi"><Hadi variant="head" /></div>
          </Reveal>
        </div>
      </section>

      {/* Boxes */}
      <section className="lx-section" id="boxes">
        <Reveal className="lx-head center"><Tag>Gift boxes</Tag><h2 className="display-sm"><span className="fade">Three boxes,</span> fixed prices</h2></Reveal>
        <div className="lx-tiers">
          {Object.values(TIERS).map((t, i) => (
            <Reveal key={t.id} delay={i * 100} className={`lx-tier ${t.id === "signature" ? "hi" : ""}`}>
              <span className="lx-tier-name">{t.nameEn} <span lang="ar">{t.nameAr}</span></span>
              <span className="lx-tier-price"><small>AED</small>{t.priceAed}</span>
              <p>{t.contentsEn}</p>
              <p dir="rtl" lang="ar" className="ar">{t.contentsAr}</p>
              {t.id === "signature" && <span className="lx-tier-glow" />}
            </Reveal>
          ))}
        </div>
        <Reveal><p className="lx-rules">5% off from 200 boxes <i /> 8% off from 500 <i /> 5% VAT <i /> 30% deposit <i /> at least 7 days&apos; notice</p></Reveal>
      </section>

      {/* Fair split */}
      <section className="lx-section" id="split">
        <Reveal className="lx-head"><Tag>Fair split</Tag><h2 className="display-sm"><span className="fade">One order,</span> four families</h2></Reveal>
        <Reveal>
          <p className="lx-lead">
            {EX_QTY} Signature boxes come to <b>AED {aed(ex.totalAed, 2)}</b> with {ex.discountPct}% off and VAT. They are shared by stock,
            and the two leftover boxes go to {lowest.nameEn}, who has earned least this season.
          </p>
        </Reveal>
        <div className="lx-split">
          {exSplit.map((a, i) => (
            <Reveal key={a.memberId} delay={i * 80} className="lx-split-row">
              <span className="who"><b>{a.m.nameEn}</b><small>{a.m.productEn}</small></span>
              <span className="bar"><i style={{ width: `${(a.boxes / exSplit[0].boxes) * 100}%` }} /></span>
              <span className="n"><b>{a.boxes}</b> boxes</span>
              <span className="aed">AED {aed(a.share, 2)}</span>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Try it */}
      <section className="lx-section" id="try">
        <Reveal className="lx-head"><Tag>Try the pilot</Tag><h2 className="display-sm"><span className="fade">Five ways</span> in</h2></Reveal>
        <ul className="lx-links">
          {PAGES.map((p, i) => (
            <Reveal as="li" key={p.href} delay={i * 60}>
              <Link href={p.href}>
                <span className="num">0{i + 1}</span>
                <b>{p.t}</b>
                <span className="d">{p.d}</span>
                <span className="go">↗</span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* Real vs simulated */}
      <section className="lx-section" id="pilot">
        <Reveal className="lx-head"><Tag>Pilot</Tag><h2 className="display-sm"><span className="fade">What&apos;s real</span> today</h2></Reveal>
        <div className="lx-real">
          <Reveal>
            <h3>Real</h3>
            <p>Hadi, the ordering assistant, in Arabic and English. Pricing, discount, VAT, deposit and delivery-date rules. The split of every order across families. Orders, shares and replies on the dashboard.</p>
          </Reveal>
          <Reveal delay={100}>
            <h3 className="sim">Simulated</h3>
            <p>Payments, VAT invoices and deposits: no money is collected. WhatsApp delivery, shown on on-screen phones. The four families, their stock and earnings are sample data. Delivery is not handled.</p>
          </Reveal>
        </div>
      </section>

      {/* Final call */}
      <section className="lx-final">
        <span className="orb orb-c" />
        <Reveal><Tag>Get started</Tag></Reveal>
        <Reveal delay={80}><h2 className="display"><span className="fade">Ready to</span> order?</h2></Reveal>
        <Reveal delay={140}><p className="lx-lead center">Hadi is ready on the chat. It takes about two minutes.</p></Reveal>
        <Reveal delay={200}><div className="lx-cta center"><Link href="/chat" className="lx-pill lg">Order from Hadi</Link><Link href="/demo" className="lx-link">Watch the demo →</Link></div></Reveal>
      </section>

      <footer className="lx-footer">
        <div className="lx-footer-brand"><span className="lx-nav-avatar"><Hadi variant="head" /></span><span>Hadaya Liwa · <span lang="ar">هدايا ليوا</span></span></div>
        <p>Tatweer Hackathon Edition 2 · Track 2: Community · Riya Deepak Shet, Jayanta Prashar, Himasri Allu, Seifeldin Abdellatif</p>
        <div className="lx-footer-links">
          <Link href="/demo">Demo</Link><Link href="/chat">Chat</Link><Link href="/phones">Phones</Link><Link href="/admin">Admin</Link><Link href="/test-log">Tester log</Link>
          <a href="https://github.com/riyashet-hds/al-dhafra-wasl">GitHub</a>
        </div>
      </footer>
    </div>
  );
}
