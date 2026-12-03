import { createReport, formatBirthDate } from "../src/numerology.js";
import { answerFromSources, searchKnowledge } from "./knowledge.js";

function isValidDate(value) {
  const date = new Date(`${value}T12:00:00`);
  return !Number.isNaN(date.getTime()) && value === date.toISOString().slice(0, 10) && date <= new Date();
}
function parseDate(text) {
  const value = text.trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(value) && isValidDate(value)) return value;
  const match = value.match(/^(\d{1,2})[/. -](\d{1,2})[/. -](\d{4})$/);
  if (!match) return null;
  const [, day, month, year] = match;
  const iso = `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
  return isValidDate(iso) ? iso : null;
}

async function responseFor(text) {
  const input = text.trim();
  if (/^\/(start|help)(@\w+)?\b/i.test(input)) return "Welcome to Orbit ✳\n\nI can calculate birth-date numbers or look up questions in a numerology reference.\n\n/report — get a birth-date reading\n/about — how this bot works\n/help — show this guide\n\nAsk a question about numerology, or send your date as YYYY-MM-DD or DD/MM/YYYY. Numerology is a symbolic practice, not a prediction.";
  if (/^\/about(@\w+)?\b/i.test(input)) return "Orbit calculates a life path, birthday, and personal year using one common digit-reduction method. For questions, it searches the supplied scanned numerology book and returns related passages with page references. The text was OCR-processed and may contain errors. Readings are for reflection, not prediction.";
  if (/^\/report(@\w+)?\b/i.test(input)) return "Send your birth date as YYYY-MM-DD or DD/MM/YYYY. Example: 1992-08-17";
  if (/^(thanks|thank you|thx)\b/i.test(input)) return "You’re welcome. Take what feels useful and leave the rest.";

  const date = parseDate(input);
  if (date) {
    const report = createReport(date);
    const dateText = formatBirthDate(date);
    return `Your Orbit reading for ${dateText}\n\nLife path ${report.lifePath} — ${report.descriptions[report.lifePath].title}\n${report.descriptions[report.lifePath].text}\n\nBirthday ${report.birthday} — ${report.descriptions[report.birthday].title}\n${report.descriptions[report.birthday].text}\n\nPersonal year ${report.personalYear} — ${report.descriptions[report.personalYear].title}\n${report.descriptions[report.personalYear].text}\n\nA symbolic reading for reflection, not a prediction.`;
  }

  const result = answerFromSources(input, await searchKnowledge(input));
  const citations = result.sources.map(source => `${source.source_title}, pp. ${source.page_start}${source.page_end !== source.page_start ? `–${source.page_end}` : ""}`).join("\n");
  return citations ? `${result.answer}\n\nSource: ${citations}` : result.answer;
}

async function sendMessage(chatId, text) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const result = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ chat_id: chatId, text: text.slice(0, 4096), disable_web_page_preview: true }),
  });
  if (!result.ok) throw new Error(`Telegram sendMessage failed with status ${result.status}`);
}

export default async function handler(req, res) {
  if (req.method === "GET") return res.status(200).json({ status: "ready", service: "Orbit Telegram webhook" });
  if (req.method !== "POST") return res.status(405).setHeader("Allow", "GET, POST").end();
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const secret = process.env.TELEGRAM_WEBHOOK_SECRET;
  if (!token || !secret) return res.status(503).json({ error: "Telegram bot configuration is incomplete." });
  if (req.headers["x-telegram-bot-api-secret-token"] !== secret) return res.status(401).json({ error: "Unauthorized" });

  const message = req.body?.message;
  const chatId = message?.chat?.id;
  const text = typeof message?.text === "string" ? message.text : "";
  if (!chatId || !text) return res.status(200).json({ ok: true });
  try {
    await sendMessage(chatId, await responseFor(text));
    return res.status(200).json({ ok: true });
  } catch {
    return res.status(502).json({ error: "Could not deliver the reply." });
  }
}
