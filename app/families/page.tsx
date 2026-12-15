import Link from "next/link";
import CraftArt from "../CraftArt";
import LiwaScene from "../LiwaScene";
import Reveal from "../Reveal";
import { SiteFooter, SiteNav } from "../SiteChrome";
import "../landing.css";
import { FAMILIES } from "@/lib/families";
import { TIERS } from "@/lib/rules";
import { SEED_MEMBERS } from "@/lib/seed";

export const metadata = { title: "The families | Hadaya Liwa" };

export default function Families() {
  return (
    <div className="lx">
      <SiteNav />
      <header className="lx-hero lx-hero-sm">
        <Reveal><span className="tag">The makers</span></Reveal>
        <Reveal delay={80}><h1 className="display"><span className="fade">Meet the</span> families</h1></Reveal>
        <Reveal delay={140}><p className="lx-ar" dir="rtl" lang="ar">تعرّفوا على الأسر التي تصنع هداياكم</p></Reveal>
        <Reveal delay={200}><p className="lx-lead center">Every box is filled by families across Al Dhafra: dates from Liwa groves, Sadu from a ground loom, honey from desert Sidr trees. When your company orders, they share the work.</p></Reveal>
        <LiwaScene className="lx-hero-scene short" />
      </header>

      {FAMILIES.map((f, i) => {
        const m = SEED_MEMBERS.find((x) => x.id === f.memberId)!;
        return (
          <section key={f.memberId} className={`lx-section fam ${i % 2 ? "flip" : ""}`} id={f.memberId}>
            <Reveal className="fam-art"><CraftArt craft={f.craft} /></Reveal>
            <Reveal className="fam-text" delay={100}>
              <span className="tag">{f.placeEn} · <span lang="ar">{f.placeAr}</span></span>
              <h2 className="display-sm">{m.nameEn}</h2>
              <p className="fam-ar" lang="ar" dir="rtl">{m.nameAr}</p>
              <p className="fam-tagline">{f.taglineEn}</p>
              <p className="fam-story">{f.storyEn}</p>
              <p className="fam-story ar" lang="ar" dir="rtl">{f.storyAr}</p>
              <dl className="fam-facts">
                <div><dt>Makes</dt><dd>{f.makesEn.join(" · ")}</dd></div>
                <div><dt>In the boxes</dt><dd>{f.inBoxes.map((t) => TIERS[t as keyof typeof TIERS].nameEn).join(" · ")}</dd></div>
                <div><dt>Ready this season</dt><dd>{m.stockBoxes} boxes</dd></div>
              </dl>
            </Reveal>
          </section>
        );
      })}

      <section className="lx-final">
        <Reveal><span className="tag">Order</span></Reveal>
        <Reveal delay={80}><h2 className="display"><span className="fade">Gift their</span> work</h2></Reveal>
        <Reveal delay={140}><p className="lx-lead center">Tell Hadi how many boxes you need. Your order is shared between these families.</p></Reveal>
        <Reveal delay={200}><div className="lx-cta center"><Link href="/chat" className="lx-pill lg">Order from Hadi</Link></div></Reveal>
        <p className="fam-note">Family profiles are illustrative for this pilot.</p>
      </section>
      <SiteFooter />
    </div>
  );
}
