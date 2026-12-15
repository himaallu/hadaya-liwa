// Hadaya Liwa ordering agent: one Claude conversation per buyer (web session or WhatsApp number).
// Manual tool-use loop so we can cap tool calls per turn and keep prices tool-sourced.
import Anthropic from "@anthropic-ai/sdk";
import type { BetaMessageParam, BetaToolUnion, BetaToolResultBlockParam, BetaToolUseBlock } from "@anthropic-ai/sdk/resources/beta/messages/messages";
import { store } from "./store";
import { confirmOrder, createQuote, QuoteInput, todayUae } from "./orders";
import { TIERS } from "./rules";

export const MODEL = "claude-sonnet-5-5";
export const MAX_TOOL_CALLS_PER_TURN = 6;

const tools: BetaToolUnion[] = [
  {
    name: "create_quote",
    description:
      "Price a corporate gift-box order from the Hadaya Liwa cooperative and save it as a quote. " +
      "Call only once you have quantity, tier or per-box budget, delivery date, city and company. " +
      "Returns every price figure (unit price, discount, VAT, total, deposit) or an error to explain to the buyer.",
    strict: true,
    input_schema: {
      type: "object",
      additionalProperties: false,
      properties: {
        qty: { type: "integer", description: "Number of gift boxes" },
        tier: { type: "string", enum: ["essential", "signature", "heritage", "unknown"], description: "Box tier, or 'unknown' if the buyer gave a budget instead" },
        budget_per_box_aed: { type: "number", description: "Buyer's per-box budget in AED, or 0 if they chose a tier" },
        deliver_by: { type: "string", description: "Delivery date, YYYY-MM-DD" },
        city: { type: "string", description: "Delivery city in the UAE" },
        company: { type: "string", description: "Buyer's company name" },
      },
      required: ["qty", "tier", "budget_per_box_aed", "deliver_by", "city", "company"],
    },
  },
  {
    name: "confirm_order",
    description:
      "Confirm a quote as an order after the buyer has explicitly said yes to that quote's total. " +
      "Splits the boxes across cooperative members and messages each producer their share.",
    strict: true,
    input_schema: {
      type: "object",
      additionalProperties: false,
      properties: { quote_id: { type: "string", description: "quote_id returned by create_quote" } },
      required: ["quote_id"],
    },
  },
];

function systemPrompt(today: string) {
  const tiers = Object.values(TIERS).map((t) => `- ${t.nameEn} / ${t.nameAr}: ${t.contentsEn}`).join("\n");
  return `You are the ordering assistant for Hadaya Liwa (هدايا ليوا), a cooperative of Al Dhafra producers (date farmers, Sadu weavers, bakhoor and honey makers) who jointly fill corporate gift orders for Ramadan, Eid and National Day. You talk with company buyers on WhatsApp or web chat.

Today is ${today} (UAE).

Your job: take the buyer from first message to a confirmed order.
1. Collect these five details, asking for ONE at a time, in this order unless the buyer already gave some: number of boxes; tier or per-box budget; deliver-by date; delivery city; company name. Don't re-ask for anything already given. Turn relative dates ("next Thursday", "before Eid") into a YYYY-MM-DD date and say which date you used.
2. When you have all five, call create_quote. Present the result briefly: tier and contents, quantity, unit price, any discount, VAT, total, 30% deposit. Ask the buyer to confirm.
3. Only after the buyer clearly confirms that quote, call confirm_order with its quote_id, then give them the order reference.

Box tiers (contents only; prices come from create_quote):
${tiers}

Rules:
- Never state, estimate or calculate a price, discount, VAT, total, deposit or availability yourself. Every number you give must come from a tool result in this conversation. If asked about prices before you have a quote, say you'll price it once you have the details.
- If a tool returns an error, explain it plainly and ask for what's needed to fix it (for example a later delivery date).
- Payment, VAT invoicing and the deposit are simulated in this pilot; say so when you present a quote or confirm an order. Never ask for card or bank details.
- Reply in the language of the buyer's latest message: Arabic (Gulf-friendly Modern Standard Arabic) or English.
- Keep replies short and plain: this is a phone chat. No markdown headings or tables; short lines and simple bullets are fine.
- Stay on gift orders. For anything else, say briefly what you can help with.`;
}

interface Conversation {
  id: string;
  channel: "web" | "whatsapp";
  messages: BetaMessageParam[];
  updatedAt: string;
}

let _client: Anthropic | null = null;
const client = () => (_client ??= new Anthropic());

async function runTool(block: BetaToolUseBlock, conv: Conversation): Promise<string> {
  try {
    if (block.name === "create_quote") {
      const i = block.input as Record<string, unknown>;
      const input: QuoteInput = {
        qty: Number(i.qty),
        tier: i.tier && i.tier !== "unknown" ? (i.tier as QuoteInput["tier"]) : undefined,
        budget_per_box_aed: Number(i.budget_per_box_aed) > 0 ? Number(i.budget_per_box_aed) : undefined,
        deliver_by: String(i.deliver_by ?? ""),
        city: String(i.city ?? ""),
        company: String(i.company ?? ""),
      };
      return JSON.stringify(await createQuote(input, conv.id));
    }
    if (block.name === "confirm_order") {
      const i = block.input as { quote_id?: string };
      return JSON.stringify(await confirmOrder(String(i.quote_id ?? ""), conv.id, conv.channel));
    }
    return JSON.stringify({ ok: false, error: `Unknown tool ${block.name}` });
  } catch (e) {
    console.error("[agent] tool error", e);
    return JSON.stringify({ ok: false, error: "Internal error running the tool. Apologise and ask the buyer to try again." });
  }
}

const RESET_WORDS = new Set(["reset", "restart", "new order", "طلب جديد", "ابدأ من جديد"]);

/** Handle one buyer message and return the reply text. */
export async function chat(conversationId: string, channel: "web" | "whatsapp", userText: string): Promise<string> {
  const s = store();
  const text = userText.trim().slice(0, 2000);
  let conv = (await s.get<Conversation>("conversations", conversationId)) ?? {
    id: conversationId, channel, messages: [], updatedAt: new Date().toISOString(),
  };
  if (RESET_WORDS.has(text.toLowerCase())) {
    conv = { ...conv, messages: [] };
    await s.put("conversations", conversationId, conv);
    return "Started a new order. How many gift boxes do you need?\nبدأنا طلباً جديداً. كم علبة هدايا تحتاج؟";
  }

  const messages = conv.messages;
  messages.push({ role: "user", content: text || "(empty message)" });
  const system = systemPrompt(todayUae());
  let toolCalls = 0;
  let reply = "";

  for (let round = 0; round < MAX_TOOL_CALLS_PER_TURN + 2; round++) {
    const limitHit = toolCalls >= MAX_TOOL_CALLS_PER_TURN;
    const response = await client().beta.messages.create({
      model: MODEL,
      max_tokens: 16000,
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      output_config: { effort: "low" },
      system,
      tools,
      tool_choice: limitHit ? { type: "none" } : { type: "auto" },
      messages,
    });
    messages.push({ role: "assistant", content: response.content } as BetaMessageParam);

    if (response.stop_reason === "refusal") {
      reply = "Sorry, I can't help with that. I can help you order corporate gift boxes.\nعذراً، لا أستطيع المساعدة في ذلك. يمكنني مساعدتك في طلب علب الهدايا.";
      break;
    }
    const toolUses = response.content.filter((b): b is BetaToolUseBlock => b.type === "tool_use");
    reply = response.content.filter((b) => b.type === "text").map((b) => (b as { text: string }).text).join("\n").trim();
    if (response.stop_reason !== "tool_use" || toolUses.length === 0) break;

    const results: BetaToolResultBlockParam[] = [];
    for (const tu of toolUses) {
      if (toolCalls >= MAX_TOOL_CALLS_PER_TURN) {
        results.push({ type: "tool_result", tool_use_id: tu.id, is_error: true, content: "Tool call limit for this turn reached. Reply to the buyer now." });
        continue;
      }
      toolCalls++;
      results.push({ type: "tool_result", tool_use_id: tu.id, content: await runTool(tu, conv) });
    }
    messages.push({ role: "user", content: results });
  }

  if (!reply) reply = "Sorry, something went wrong on our side. Please send your last message again.\nعذراً، حدث خطأ. أرسل رسالتك مرة أخرى من فضلك.";
  conv.updatedAt = new Date().toISOString();
  await s.put("conversations", conversationId, conv);
  return reply;
}
