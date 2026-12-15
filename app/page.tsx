import Link from "next/link";
import CraftArt from "./CraftArt";
import Hadi from "./Hadi";
import LiwaScene from "./LiwaScene";
import Reveal from "./Reveal";
import SaduBand from "./SaduBand";
import { SiteFooter, SiteNav } from "./SiteChrome";
import "./landing.css";
import { FAMILIES } from "@/lib/families";
import { allocate, memberShareAed, price, TIERS } from "@/lib/rules";
import { SEED_MEMBERS } from "@/lib/seed";

const aed = (n: number, dp = 0) => n.toLocaleString("en", { minimumFractionDigits: dp, maximumFractionDigits: dp });

// Worked example, computed by the same rules the assistant uses.
const EX_QTY = 250;
const ex = price(EX_QTY, "signature");
const exSplit = allocate(EX_QTY, SEED_MEMBERS).map((a) => {
  const m = SEED_MEMBERS.find((x) => x.id === a.memberId)!;
  return { ...a, m, f: FAMILIES.find((f) => f.memberId === a.memberId)!, share: memberShareAed(a.boxes, ex) };
});

const STEPS = [
  { t: "Message Hadi", d: "On WhatsApp, in Arabic or English. Tell him how many boxes, which box or your budget, the date, the city and your company." },
  { t: "Get your quote", d: "Fixed prices per box, 5% off from 200 boxes and 8% from 500, plus VAT. Confirm and pay a 30% deposit to start." },
  { t: "The families say what they can make", d: "Your order goes out to the families on WhatsApp. Each replies with how many boxes they can make, and anything left is offered to the others." },
  { t: "Boxes made by hand, delivered", d: "Dates, Sadu, bakhoor and honey are packed in Al Dhafra and delivered by your date. The balance is due on delivery." },
];

const FLOW = [
  { icon: "🏢", t: "Company", d: "Messages Hadi on WhatsApp", kind: "buyer" },
  { icon: "🐪", t: "Hadi", d: "Quotes from fixed prices", kind: "hadi" },
  { icon: "💳", t: "Deposit", d: "30% paid by link", kind: "buyer" },
  { icon: "🌴", t: "Families", d: "Each pledges what they can make", kind: "fam" },
  { icon: "🎁", t: "Delivered", d: "Handmade boxes, on the date", kind: "fam" },
];

function Tag({ children }: { children: React.ReactNode }) {
  return <span className="tag">{children}</span>;
}

export default function Landing() {
  return (
    <div className="lx">
      <SiteNav />

      {/* Hero */}
      <header className="lx-hero">
        <Reveal><Tag>Corporate gifts from Al Dhafra</Tag></Reveal>
        <Reveal delay={80}>
          <h1 className="display"><span className="fade">Gifts made by</span> the families of Al Dhafra</h1>
        </Reveal>
        <Reveal delay={120}>
          <p className="lx-oneliner">Order corporate gift boxes on WhatsApp, and we share the work between Al Dhafra families who make them by hand.</p>
        </Reveal>
        <Reveal delay={160}><p className="lx-ar" dir="rtl" lang="ar">اطلبوا هدايا شركتكم عبر واتساب، ونوزّع العمل على أسر الظفرة التي تصنعها يدوياً</p></Reveal>
        <Reveal delay={220}>
          <div className="lx-cta">
            <Link href="/chat" className="lx-pill lg">Order from Hadi</Link>
            <Link href="/demo" className="lx-link">Watch the 1-minute demo →</Link>
          </div>
        </Reveal>
        <Reveal delay={300} className="lx-hero-stage">
          <div className="lx-bubble">
            <b>Marhaba, I&apos;m Hadi.</b>
            <span>Tell me how many gift boxes your company needs, and I&apos;ll have the families of Al Dhafra make them.</span>
            <span dir="rtl" lang="ar" className="lx-bubble-ar">مرحباً، أنا هادي. أخبروني كم علبة هدايا تحتاجون.</span>
          </div>
          <Hadi className="lx-hadi" />
        </Reveal>
        <LiwaScene className="lx-hero-scene" />
      </header>
      <SaduBand />

      {/* Statement */}
      <section className="lx-statement">
        <Reveal>
          <p className="display-md">
            <span className="fade">Khalas dates from Liwa groves.</span> Sadu woven on a ground loom. <span className="fade">Bakhoor and Sidr honey from the desert.</span> Every box is made by hand, and every order becomes a season&apos;s work for a family.
          </p>
        </Reveal>
      </section>

      {/* How it works */}
      <section className="lx-section" id="how">
        <Reveal className="lx-head"><Tag>How it works</Tag><h2 className="display-sm"><span className="fade">From one message</span> to four families</h2></Reveal>
        <Reveal className="lx-flow" delay={60}>
          <ol aria-label="How an order flows">
            {FLOW.map((f, i) => (
              <li key={f.t} className={f.kind}>
                <span className="ico" aria-hidden>{f.icon}</span>
                <b>{f.t}</b>
                <small>{f.d}</small>
                {i < FLOW.length - 1 && <span className="arrow" aria-hidden />}
              </li>
            ))}
          </ol>
          <p className="lx-flow-loop"><span aria-hidden>↺</span> A family can&apos;t make all its boxes? The rest go out as <b>open demand</b> and the other families pledge them.</p>
        </Reveal>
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

      {/* The families */}
      <section className="lx-section" id="families">
        <Reveal className="lx-head"><Tag>The families</Tag><h2 className="display-sm"><span className="fade">One order,</span> four families</h2></Reveal>
        <Reveal>
          <p className="lx-lead">
            An order of {EX_QTY} Signature boxes (AED {aed(ex.totalAed, 2)}) is offered to the families by how much each has ready.
            Each replies with how many they can make, and any boxes left are offered to the others.
          </p>
        </Reveal>
        <div className="lx-split">
          {exSplit.map((a, i) => (
            <Reveal key={a.memberId} delay={i * 80} className="lx-split-row">
              <Link href={`/families#${a.memberId}`} className="who">
                <CraftArt craft={a.f.craft} className="who-art" />
                <span><b>{a.m.nameEn}</b><small>{a.f.placeEn} · {a.m.productEn}</small></span>
              </Link>
              <span className="bar"><i style={{ width: `${(a.boxes / exSplit[0].boxes) * 100}%` }} /></span>
              <span className="n"><b>{a.boxes}</b> boxes</span>
              <span className="aed">AED {aed(a.share, 2)}</span>
            </Reveal>
          ))}
        </div>
        <Reveal><div className="lx-cta left"><Link href="/families" className="lx-link">Meet the families →</Link></div></Reveal>
      </section>

      {/* Final call */}
      <section className="lx-final">
        <Reveal><Tag>Ramadan · Eid · National Day</Tag></Reveal>
        <Reveal delay={80}><h2 className="display"><span className="fade">Ready to</span> order?</h2></Reveal>
        <Reveal delay={140}><p className="lx-lead center">Hadi takes your order in about two minutes, in Arabic or English.</p></Reveal>
        <Reveal delay={200}><div className="lx-cta center"><Link href="/chat" className="lx-pill lg">Order from Hadi</Link><Link href="/families" className="lx-link">Meet the families →</Link></div></Reveal>
        <div className="lx-final-hadi"><Hadi variant="head" /></div>
      </section>

      <SiteFooter />
    </div>
  );
}
