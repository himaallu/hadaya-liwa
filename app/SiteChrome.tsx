import Link from "next/link";
import Hadi from "./Hadi";
import SaduBand from "./SaduBand";

export function SiteNav() {
  return (
    <nav className="lx-nav">
      <Link href="/" className="lx-nav-brand">
        <span className="lx-nav-avatar"><Hadi variant="head" /></span>
        Hadaya Liwa
      </Link>
      <Link href="/#how">How it works</Link>
      <Link href="/#boxes">Boxes</Link>
      <Link href="/families">The families</Link>
      <Link href="/chat" className="lx-pill">Order now</Link>
    </nav>
  );
}

export function SiteFooter() {
  return (
    <>
      <SaduBand className="lx-footer-sadu" />
      <footer className="lx-footer">
        <div className="lx-footer-brand"><span className="lx-nav-avatar"><Hadi variant="head" /></span><span>Hadaya Liwa · <span lang="ar">هدايا ليوا</span></span></div>
        <p>Corporate gifts made by the families of Al Dhafra.</p>
        <div className="lx-footer-links">
          <Link href="/chat">Order</Link><Link href="/families">The families</Link><Link href="/#boxes">Boxes</Link><Link href="/demo">1-minute demo</Link>
        </div>
        <p className="lx-footer-pilot">
          Pilot for Tatweer Hackathon 2026 · <Link href="/phones">Producer phones</Link> · <Link href="/admin">Cooperative dashboard</Link> · <Link href="/test-log">Tester log</Link> · <a href="https://github.com/riyashet-hds/al-dhafra-wasl">GitHub</a>
        </p>
      </footer>
    </>
  );
}
