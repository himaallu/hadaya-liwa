import twilio from "twilio";

export function twilioConfigured() {
  return Boolean(process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_AUTH_TOKEN && process.env.TWILIO_WHATSAPP_FROM);
}

/** Send a WhatsApp message. Returns the message SID, or "not-sent:<reason>". Never throws. */
export async function sendWhatsApp(toPhone: string, body: string): Promise<string> {
  if (!toPhone) return "not-sent:no-phone";
  if (!twilioConfigured()) {
    console.log(`[whatsapp:simulated] to ${toPhone}: ${body}`);
    return "not-sent:twilio-not-configured";
  }
  try {
    const client = twilio(process.env.TWILIO_ACCOUNT_SID!, process.env.TWILIO_AUTH_TOKEN!);
    const to = toPhone.startsWith("whatsapp:") ? toPhone : `whatsapp:${toPhone}`;
    // WhatsApp messages are capped at 1600 characters.
    const msg = await client.messages.create({ from: process.env.TWILIO_WHATSAPP_FROM!, to, body: body.slice(0, 1590) });
    return msg.sid;
  } catch (e) {
    console.error("[whatsapp] send failed", e);
    return `not-sent:${(e as Error).message}`;
  }
}

export function normalizePhone(p: string): string {
  return p.replace(/^whatsapp:/, "").replace(/[\s-]/g, "");
}
