"use client";
import { useEffect, useState } from "react";

type Msg = { id: string; at: string; direction: "to-phone" | "from-phone"; body: string };
type Phone = { id: string; nameEn: string; nameAr: string; phone: string; messages: Msg[] };

export default function Phones() {
  const [phones, setPhones] = useState<Phone[]>([]);
  const [busy, setBusy] = useState("");
  const load = async () => { const r = await fetch("/api/phones", { cache: "no-store" }); if (r.ok) setPhones((await r.json()).members); };
  useEffect(() => { load(); const t = setInterval(load, 4000); return () => clearInterval(t); }, []);

  async function reply(memberId: string, text: string) {
    setBusy(memberId);
    await fetch("/api/phones", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ memberId, text }) });
    await load();
    setBusy("");
  }

  return (
    <main className="wide">
      <h1>Producer phones (simulated) · هواتف المنتجين</h1>
      <p className="sub">Demo mode: no real WhatsApp. Each card is one cooperative member&apos;s WhatsApp. When a buyer confirms an order, each member&apos;s share arrives here; reply 1 to accept or 2 to decline. Refreshes every 4 s. <a href="/">Buyer chat</a> · <a href="/admin">Admin</a></p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 12 }}>
        {phones.map((p) => (
          <div key={p.id} style={{ background: "#fff", border: "1px solid var(--line)", borderRadius: 16, padding: 10, display: "flex", flexDirection: "column", minHeight: 360 }}>
            <b>{p.nameEn}</b>
            <small dir="rtl">{p.nameAr}</small>
            <small style={{ color: "var(--muted)" }}>{p.phone} (demo number)</small>
            <div className="chat" style={{ minHeight: 220, flex: 1, margin: "8px 0", padding: 8, overflowY: "auto", maxHeight: 420 }}>
              {p.messages.length === 0 && <small className="sub">No messages yet.</small>}
              {p.messages.map((m) => (
                <div key={m.id} className={`msg ${m.direction === "from-phone" ? "me" : "bot"}`} dir="auto" style={{ fontSize: ".85rem" }}>{m.body}</div>
              ))}
            </div>
            <div style={{ display: "flex", gap: 6 }}>
              <button disabled={busy === p.id} onClick={() => reply(p.id, "1")} style={{ flex: 1 }}>1 · Accept / قبول</button>
              <button disabled={busy === p.id} onClick={() => reply(p.id, "2")} style={{ flex: 1, background: "var(--bad)" }}>2 · Decline / اعتذار</button>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
