"use client";
import { useEffect, useRef, useState } from "react";

type Msg = { from: "me" | "bot"; text: string };
const GREETING =
  "Marhaba! I can put together corporate gift boxes from Al Dhafra producers.\nHow many boxes do you need?\n\nمرحباً! أجهّز لكم علب هدايا للشركات من منتجي الظفرة.\nكم علبة تحتاجون؟";

export default function Home() {
  const [msgs, setMsgs] = useState<Msg[]>([{ from: "bot", text: GREETING }]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [sid, setSid] = useState("");
  const end = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let id = localStorage.getItem("hadaya_sid");
    if (!id) { id = crypto.randomUUID(); localStorage.setItem("hadaya_sid", id); }
    setSid(id);
  }, []);
  useEffect(() => end.current?.scrollIntoView({ behavior: "smooth" }), [msgs]);

  async function send(e: React.FormEvent) {
    e.preventDefault();
    const t = text.trim();
    if (!t || busy) return;
    setMsgs((m) => [...m, { from: "me", text: t }]);
    setText("");
    setBusy(true);
    try {
      const r = await fetch("/api/chat", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ sessionId: sid, message: t }) });
      const j = await r.json();
      setMsgs((m) => [...m, { from: "bot", text: j.reply ?? j.error ?? "Error" }]);
    } catch {
      setMsgs((m) => [...m, { from: "bot", text: "Network error, please try again. / خطأ في الشبكة، حاول مرة أخرى." }]);
    } finally { setBusy(false); }
  }

  function newOrder() {
    const id = crypto.randomUUID();
    localStorage.setItem("hadaya_sid", id);
    setSid(id);
    setMsgs([{ from: "bot", text: GREETING }]);
  }

  const join = process.env.NEXT_PUBLIC_SANDBOX_JOIN;
  const num = process.env.NEXT_PUBLIC_SANDBOX_NUMBER;
  return (
    <main>
      <h1>Hadaya Liwa · هدايا ليوا</h1>
      <p className="sub">Corporate gift boxes for Ramadan, Eid and National Day, filled together by Al Dhafra producers.</p>
      <div className="banner">
        Pilot: payments, VAT invoices and deposits are <b>simulated</b>. No money is collected.
        {join && num && (<> Prefer WhatsApp? Send <b>{join}</b> to <b>{num}</b>, then say hello.</>)}
      </div>
      <div className="chat">
        {msgs.map((m, i) => (<div key={i} className={`msg ${m.from}`} dir="auto">{m.text}</div>))}
        {busy && <div className="msg bot">…</div>}
        <div ref={end} />
      </div>
      <form className="send" onSubmit={send}>
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Type a message / اكتب رسالة" dir="auto" />
        <button disabled={busy || !sid}>Send</button>
      </form>
      <p className="sub" style={{ marginTop: 12 }}>
        <button className="ghost" onClick={newOrder}>New order</button> · <a href="/phones">Producer phones (demo)</a> · <a href="/test-log">Tester feedback form</a>
      </p>
    </main>
  );
}
